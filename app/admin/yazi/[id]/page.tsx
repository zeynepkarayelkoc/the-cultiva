'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import AdminShell from '@/components/AdminShell'
import RichEditor from '@/components/RichEditor'
import { dosyaKontrol } from '@/lib/upload'

export default function YaziDuzenle() {
  const { id } = useParams() as { id: string }
  const [title, setTitle]       = useState('')
  const [slug, setSlug]         = useState('')
  const [excerpt, setExcerpt]   = useState('')
  const [category, setCategory] = useState('yasam')
  const [readTime, setReadTime] = useState(5)
  const [published, setPublished] = useState(false)
  const [coverUrl, setCoverUrl]       = useState('')
  const [uploading, setUploading]     = useState(false)
  const [authorName, setAuthorName]   = useState('')
  const [authors, setAuthors]         = useState<{ id: string; name: string }[]>([])
  const [categories, setCategories]   = useState<{ slug: string; name: string }[]>([])
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')
  const [preview, setPreview]   = useState(false)
  const [contentHtml, setContentHtml] = useState('')
  // SEO alanları. Bir dönem yalnızca "yeni yazı" sayfasında vardı; mevcut
  // yazıların Google'daki başlığını değiştirmenin bir yolu yoktu.
  const [metaTitle, setMetaTitle]     = useState('')
  const [metaDesc, setMetaDesc]       = useState('')
  const editorRef    = useRef<HTMLDivElement>(null)
  const coverFileRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.from('posts').select('*').eq('id', id).single().then(({ data }) => {
      if (!data) return
      setTitle(data.title ?? '')
      setSlug(data.slug ?? '')
      setExcerpt(data.excerpt ?? '')
      setCategory(data.category ?? 'yasam')
      setReadTime(data.read_time ?? 5)
      setPublished(data.published ?? false)
      setCoverUrl(data.cover_url ?? '')
      setAuthorName(data.author_name ?? '')
      setMetaTitle(data.meta_title ?? '')
      setMetaDesc(data.meta_description ?? '')
      setContentHtml(data.content ?? '')
      setLoading(false)
    })
    supabase.from('authors').select('id, name').order('name').then(({ data }) => {
      if (data) setAuthors(data)
    })
    supabase.from('categories').select('slug, name').order('sort_order').then(({ data }) => {
      if (data) setCategories(data)
    })
  }, [id])

  // Yazı yüklenirken editör henüz DOM'da olmadığı için içeriği o anda
  // yazamıyoruz. Loading bitip editör mount olduktan sonra bir kez doldur.
  useEffect(() => {
    if (loading) return
    const el = editorRef.current
    if (el && el.innerHTML === '') el.innerHTML = contentHtml
  }, [loading])

  // Görsel yükleme. Hem kapak hem içerik görselleri bunu kullanır.
  const uploadFile = useCallback(async (file: File, folder: string): Promise<string | null> => {
    const sorun = dosyaKontrol(file)
    if (sorun) { alert(sorun); return null }
    setUploading(true)
    const ext  = file.name.split('.').pop()
    const path = `${folder}/${crypto.randomUUID()}.${ext}`
    const { error: upErr } = await supabase.storage.from('images').upload(path, file, { upsert: true })
    setUploading(false)
    if (upErr) { alert('Yükleme hatası: ' + upErr.message); return null }
    const { data } = supabase.storage.from('images').getPublicUrl(path)
    return data.publicUrl
  }, [])

  const handle = async (e: React.FormEvent) => {
    e.preventDefault()

    // Güvenlik: editör boşken kaydetmek mevcut içeriği silmesin.
    const editorHtml = editorRef.current?.innerHTML ?? ''
    const bos = editorHtml.replace(/<[^>]+>|&nbsp;|\s/g, '') === ''
    if (bos && contentHtml.trim() !== '') {
      setError('İçerik boş görünüyor, kayıt iptal edildi. Sayfayı yenileyip tekrar dene.')
      return
    }

    setSaving(true); setError(''); setSuccess('')
    const { error: err } = await supabase.from('posts').update({
      title, slug, excerpt, cover_url: coverUrl || null,
      content: editorHtml,
      category, read_time: readTime, published,
      author_name: authorName || null,
      meta_title: metaTitle.trim() || null,
      meta_description: metaDesc.trim() || null,
    }).eq('id', id)
    if (err) setError(err.message)
    else {
      setSuccess('Kaydedildi ✓')
      // Yazının ve kategorisinin önbelleğini hemen temizle (bkz. app/api/yenile).
      fetch('/api/yenile', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ yollar: [`/yazi/${slug}`, `/${category}`] }),
      }).catch(() => {})
    }
    setSaving(false)
  }

  const handleDelete = async () => {
    if (!confirm('Bu yazıyı silmek istediğine emin misin?')) return
    await supabase.from('posts').delete().eq('id', id)
    router.push('/admin')
  }

  if (loading) return (
    <AdminShell title="Yazıyı düzenle">
      <div style={{ color: '#a89c8c', fontSize: '0.85rem' }}>yükleniyor…</div>
    </AdminShell>
  )

  return (
    <AdminShell
      title="Yazıyı düzenle"
      action={
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {success && <span style={{ fontSize: '0.72rem', color: '#4f7a52' }}>{success}</span>}
          {error && <span style={{ fontSize: '0.72rem', color: '#b03030' }}>{error}</span>}
          <button type="button" onClick={() => setPreview(p => !p)} style={{ ...topBtn, border: '1px solid #e4ddd1', color: '#2c2419' }}>
            {preview ? 'düzenle' : 'önizle'}
          </button>
          {published && (
            <Link href={`/yazi/${slug}`} target="_blank" style={{ ...topBtn, border: '1px solid #e4ddd1', color: '#7d7264' }}>
              sitede gör ↗
            </Link>
          )}
          <button type="button" onClick={() => setPublished(p => !p)} style={{
            ...topBtn,
            color: published ? '#fff' : '#2c2419',
            background: published ? '#4f7a52' : '#fff',
            border: `1px solid ${published ? '#4f7a52' : '#e4ddd1'}`,
          }}>
            {published ? '● yayında' : '○ taslak'}
          </button>
          <button type="button" onClick={handleDelete} style={{ ...topBtn, color: '#b03030', border: '1px solid #e4c9c9', background: '#fff' }}>sil</button>
          <button form="edit-form" type="submit" disabled={saving} style={{ ...topBtn, background: '#b5734a', color: '#fff', border: 'none', opacity: saving ? 0.7 : 1 }}>
            {saving ? '…' : 'güncelle'}
          </button>
        </div>
      }
    >
      <form id="edit-form" onSubmit={handle}>
        <div style={{ maxWidth: 860 }}>
          <textarea
            value={title} onChange={e => setTitle(e.target.value)} required rows={2}
            placeholder="Yazı başlığı..."
            style={{
              width: '100%', background: 'transparent', border: 'none',
              borderBottom: '1px solid #e4ddd1',
              color: '#2c2419', outline: 'none', resize: 'none',
              fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', lineHeight: 1.2,
              paddingBottom: '1rem', marginBottom: '1.5rem',
            }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 70px', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div><label style={lbl}>slug</label><input value={slug} onChange={e => setSlug(e.target.value)} required style={inp} /></div>
            <div><label style={lbl}>kategori</label>
              <select value={category} onChange={e => setCategory(e.target.value)} style={inp}>
                {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label style={lbl}>yazar</label>
              {authors.length > 0 ? (
                <select value={authorName} onChange={e => setAuthorName(e.target.value)} style={inp}>
                  <option value="">seç</option>
                  {authors.map(a => (
                    <option key={a.id} value={a.name}>{a.name}</option>
                  ))}
                </select>
              ) : (
                <input value={authorName} onChange={e => setAuthorName(e.target.value)} placeholder="Yazar adı" style={inp} />
              )}
            </div>
            <div><label style={lbl}>dk okuma</label><input type="number" min={1} max={99} value={readTime} onChange={e => setReadTime(+e.target.value)} style={inp} /></div>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={lbl}>özet</label>
            <textarea value={excerpt} onChange={e => setExcerpt(e.target.value)} rows={2} style={{ ...inp, resize: 'vertical', lineHeight: 1.6 }} />
          </div>

          {/* SEO: Google'da görünen başlık ve açıklama. Boş bırakılırsa yazı başlığı ve özet kullanılır. */}
          <details style={{ marginBottom: '1.5rem' }} open={!!(metaTitle || metaDesc)}>
            <summary style={{ ...lbl, cursor: 'pointer', userSelect: 'none' }}>
              ▸ SEO ayarları <span style={{ textTransform: 'none', letterSpacing: 0 }}>(boş bırakırsan başlık ve özet kullanılır)</span>
            </summary>
            <div style={{ paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <label style={lbl}>meta başlık (Google&apos;da görünen)</label>
                <input value={metaTitle} onChange={e => setMetaTitle(e.target.value)} placeholder={title} maxLength={70} style={inp} />
                <div style={{ fontSize: '0.62rem', color: metaTitle.length > 60 ? '#b03030' : '#a89c8c', marginTop: 3 }}>
                  {metaTitle.length}/60 · insanların aradığı kelimeyle başlamaya çalış
                </div>
              </div>
              <div>
                <label style={lbl}>meta açıklama</label>
                <textarea value={metaDesc} onChange={e => setMetaDesc(e.target.value)} placeholder={excerpt} maxLength={170} rows={2} style={{ ...inp, resize: 'vertical' }} />
                <div style={{ fontSize: '0.62rem', color: metaDesc.length > 158 ? '#b03030' : '#a89c8c', marginTop: 3 }}>{metaDesc.length}/158</div>
              </div>
            </div>
          </details>

          {/* Kapak görseli */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={lbl}>kapak görseli</label>
            <div style={{ border: '1px solid #e4ddd1', borderRadius: 12, overflow: 'hidden', background: '#fbf9f6' }}>
              {coverUrl && (
                <div style={{ position: 'relative' }}>
                  <img src={coverUrl} alt="cover" style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
                  <button type="button" onClick={() => setCoverUrl('')} style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.6)', border: 'none', color: '#2c2419', borderRadius: 6, padding: '0.3rem 0.6rem', fontSize: '0.72rem', cursor: 'pointer' }}>✕ kaldır</button>
                </div>
              )}
              <div style={{ padding: '0.9rem 1rem', display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="button" onClick={() => coverFileRef.current?.click()} disabled={uploading} style={{ fontSize: '0.72rem', padding: '0.45rem 0.9rem', borderRadius: 8, border: 'none', background: '#b5734a', color: '#2c2419', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  {uploading ? '⏳ yükleniyor…' : '📁 bilgisayardan yükle'}
                </button>
                <input ref={coverFileRef} type="file" accept="image/*" onChange={async e => {
                  const file = e.target.files?.[0]
                  e.target.value = ''
                  if (!file) return
                  const url = await uploadFile(file, 'covers')
                  if (url) setCoverUrl(url)
                }} style={{ display: 'none' }} />
                <span style={{ fontSize: '0.65rem', color: '#a89c8c' }}>veya</span>
                <input value={coverUrl} onChange={e => setCoverUrl(e.target.value)} placeholder="https://… görsel URL yaz" style={{ ...inp, flex: 1, minWidth: 200 }} />
              </div>
            </div>
          </div>

          <div>
            <label style={{ ...lbl, marginBottom: '0.5rem' }}>içerik</label>
            {!preview ? (
              <RichEditor
                editorRef={editorRef}
                onChange={setContentHtml}
                onUpload={uploadFile}
                minHeight={420}
              />
            ) : (
              <div className="post-content" style={{ minHeight: 420, padding: '2rem', background: '#fff', border: '1px solid #e4ddd1', color: '#2c2419', borderRadius: 10 }}>
                <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2rem', marginBottom: '1rem' }}>{title}</h1>
                <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
              </div>
            )}
          </div>
        </div>
      </form>
    </AdminShell>
  )
}

const topBtn: React.CSSProperties = { fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#2c2419', padding: '0.45rem 1rem', borderRadius: 50, background: 'transparent', cursor: 'pointer' }
const lbl: React.CSSProperties = { display: 'block', fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#a89c8c', marginBottom: '0.35rem' }
const inp: React.CSSProperties = { width: '100%', padding: '0.55rem 0.8rem', border: '1px solid #e4ddd1', borderRadius: 8, background: '#fbf9f6', color: '#2c2419', outline: 'none', fontFamily: 'inherit', fontSize: '0.84rem' }
