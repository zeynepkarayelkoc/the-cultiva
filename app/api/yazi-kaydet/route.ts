import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { onbellekYollari } from '@/lib/translations'

/*
  Yazıyı slug'a göre ekler ya da günceller (admin).

  Neden var: Uzun, araştırılmış yazıları paneldeki formu tek tek doldurmadan,
  bir JSON dosyasından yayına almak için. Var olan bir yazının adresini ve
  oluşturulma tarihini koruyarak baştan yazmak için de kullanılır.

  Gövde: { yazilar: [{ slug, title, content, excerpt?, category?, cover_url?,
           read_time?, meta_title?, meta_description?, author_name?, published? }] }
  - slug varsa: yalnızca gönderilen alanlar güncellenir (created_at, id korunur).
  - slug yoksa: yeni yazı açılır (category zorunlu).
*/
type Yazi = {
  slug: string; title?: string; content?: string; excerpt?: string | null
  category?: string; cover_url?: string | null; read_time?: number
  meta_title?: string | null; meta_description?: string | null
  author_name?: string | null; published?: boolean
}
const ALANLAR = ['title', 'content', 'excerpt', 'category', 'cover_url', 'read_time',
  'meta_title', 'meta_description', 'author_name', 'published'] as const

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 })
  const { data: profil } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profil?.role !== 'admin') return NextResponse.json({ error: 'Yetkisiz.' }, { status: 403 })

  let yazilar: Yazi[] = []
  try { yazilar = (await req.json())?.yazilar ?? [] } catch { return NextResponse.json({ error: 'Geçersiz JSON.' }, { status: 400 }) }
  if (!Array.isArray(yazilar) || !yazilar.length) return NextResponse.json({ error: 'yazilar boş.' }, { status: 400 })

  const sonuc: { slug: string; islem?: string; hata?: string }[] = []
  for (const y of yazilar) {
    const slug = String(y.slug ?? '').trim()
    if (!/^[a-z0-9-]+$/.test(slug)) { sonuc.push({ slug, hata: 'geçersiz slug' }); continue }
    const veri: Record<string, unknown> = {}
    for (const a of ALANLAR) if (y[a] !== undefined) veri[a] = y[a]

    const { data: var_ } = await supabase.from('posts').select('id, category').eq('slug', slug).maybeSingle()
    if (var_) {
      const { error } = await supabase.from('posts').update(veri).eq('id', var_.id)
      sonuc.push(error ? { slug, hata: error.message } : { slug, islem: 'güncellendi' })
      revalidatePath(`/${(veri.category as string) ?? var_.category}`)
    } else {
      if (!y.title || !y.content || !y.category) { sonuc.push({ slug, hata: 'yeni yazı için title, content, category gerekli' }); continue }
      const { error } = await supabase.from('posts').insert({ slug, author_id: user.id, published: false, ...veri })
      sonuc.push(error ? { slug, hata: error.message } : { slug, islem: 'eklendi' })
      revalidatePath(`/${y.category}`)
    }
    for (const y of onbellekYollari([`/yazi/${slug}`])) revalidatePath(y)
  }
  for (const p of ['/', '/en', '/sitemap.xml']) revalidatePath(p)
  // Sayfalar 1 gün önbellekte; panel değişikliği her yere hemen yansısın diye hepsini temizle.
  revalidatePath('/', 'layout')
  return NextResponse.json({ ok: sonuc.every(s => !s.hata), sonuc })
}
