/*
  Yazı sayfası (/yazi/<slug>). İki rota bunu kullanır:
  - app/(tr)/yazi/[slug]/page.tsx: Türkçe yazılar, <html lang="tr">
  - app/(en)/en-yazi/[slug]/page.tsx: İngilizce yazılar, <html lang="en">.
    next.config.ts İngilizce slug'ları (lib/translations.ts) oraya içeriden
    yönlendirir (rewrite); ziyaretçi ve Google adresi /yazi/<slug> olarak görür.
*/
import { createPublicClient } from '@/lib/supabase/public'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { authorSlug } from '@/lib/authorSlug'
import { cleanContent } from '@/lib/cleanContent'
import AdBanner, { REKLAM_SLOT } from '@/components/AdBanner'

/** İçeriği 2. üst düzey paragrafın sonundan ikiye böler. Yazı 5 paragraftan
 *  kısaysa bölmez (kısa yazıda iki reklam üst üste binmesin). */
function ikiyeBol(html: string): [string, string | null] {
  const paragraflar = html.match(/<\/p>/gi)?.length ?? 0
  if (paragraflar < 5) return [html, null]
  // Not: toLowerCase() kullanma. "İ" küçültülünce iki karaktere dönüşüyor, konumlar
  // kayıyor ve kesim bir etiketin ortasına düşüyordu ("<" REKLAM "h2>" hatası).
  const re = /<\/p>/gi
  let m: RegExpExecArray | null = null
  for (let i = 0; i < 2; i++) { m = re.exec(html); if (!m) return [html, null] }
  const kesim = m!.index + m![0].length
  const bas = html.slice(0, kesim)
  // Kesim bir alıntı, liste ya da kutunun içine düşüyorsa HTML bozulmasın diye bölme
  const dengeli = ['blockquote', 'div', 'ul', 'ol', 'figure', 'table', 'section'].every(e =>
    (bas.match(new RegExp(`<${e}[\\s>]`, 'gi'))?.length ?? 0) === (bas.match(new RegExp(`</${e}>`, 'gi'))?.length ?? 0))
  return dengeli ? [bas, html.slice(kesim)] : [html, null]
}
import JsonLd from '@/components/JsonLd'
import { coverUrl, kapakSrcSet } from '@/lib/coverUrl'
import { sayfaMetadata, makaleSemasi, kirintiSemasi, kisalt } from '@/lib/seo'
import { yaziDili, ceviriSlug, dilAlternatifleri, ingilizceSluglar, type Dil } from '@/lib/translations'
import { METIN, KATEGORI_ADI, tarihYerel, testYolu } from '@/lib/i18n'
import { yaziIcinTestler, benzerYazilar } from '@/lib/testVeri'
import AstrolojiAraclari from '@/components/AstrolojiAraclari'

const labels: Record<string, string> = { yasam: 'yaşam', seyahat: 'seyahat', sanat: 'sanat', sinema: 'sinema', rehber: 'rehber', kitap: 'kitap', dizi: 'dizi', astroloji: 'astroloji' }

/*
  Next.js Türkçe/emoji karakterli slug'ı sayfaya çözümlenmemiş verir
  ("iyilik-ve-kotuluk-☯︎" yerine "iyilik-ve-kotuluk-%E2%98%AF%EF%B8%8E").
  Veritabanında asıl karakterler var; çözmeden aranınca yazı 404 veriyordu.
*/
function slugCoz(s: string): string {
  try { return decodeURIComponent(s) } catch { return s }
}

async function yaziGetir(slug: string) {
  const supabase = createPublicClient(86400)
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()
  return data
}

/*
  params bir request-time API. generateStaticParams HİÇ yazılmazsa Next.js bu
  rotayı tamamen dinamik sayar ve sayfadaki "export const revalidate" sessizce
  hiçbir şey yapmaz. Yani bu fonksiyon önbelleklemenin ön koşulu.

  En yeni 100 yazıyı derlemede üretiyoruz; listede olmayanlar ilk ziyarette
  üretilip önbelleğe alınıyor (dynamicParams varsayılan olarak açık).

  try/catch şart: bu kod derleme anında çalışıyor ve bir kere Vercel derlemesi
  "supabaseUrl is required" ile düştü. Veritabanına ya da ortam değişkenlerine
  ulaşılamadığında derlemeyi komple düşürmek yerine boş liste döndürüyoruz.
  Boş liste de rotayı ISR'de tutar, sayfalar ilk ziyarette üretilir.
*/
export async function yaziStatikParametreleri(dil: Dil) {
  // İngilizce yazıların listesi kodda, veritabanına gitmeye gerek yok.
  if (dil === 'en') return ingilizceSluglar().map(slug => ({ slug }))
  try {
    const supabase = createPublicClient(0)
    const { data } = await supabase
      .from('posts')
      .select('slug')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(100)
    return (data ?? []).filter(p => yaziDili(p.slug) === 'tr').map(p => ({ slug: p.slug }))
  } catch {
    return []
  }
}

export async function yaziMetadata(params: Promise<{ slug: string }>, beklenenDil: Dil): Promise<Metadata> {
  const slug = slugCoz((await params).slug)
  const post = yaziDili(slug) === beklenenDil ? await yaziGetir(slug) : null
  if (!post) return { title: beklenenDil === 'en' ? 'Article not found' : 'Yazı bulunamadı' }

  // Panelde doldurulan SEO alanları öncelikli, boşsa başlık ve özete düşer.
  const aciklama = post.meta_description?.trim()
    || post.excerpt?.trim()
    || kisalt(post.content ?? '', 158)

  return sayfaMetadata({
    baslik: post.meta_title?.trim() || post.title,
    aciklama,
    yol: `/yazi/${post.slug}`,
    gorsel: coverUrl(post),
    tip: 'article',
    yayinTarihi: post.created_at,
    guncellemeTarihi: post.updated_at ?? post.created_at,
    yazarlar: post.author_name ? [post.author_name] : undefined,
    dil: yaziDili(post.slug),
    dilAlternatifleri: dilAlternatifleri(post.slug),
  })
}

export default async function YaziSayfasi({ params, beklenenDil }: { params: Promise<{ slug: string }>; beklenenDil: Dil }) {
  const slug = slugCoz((await params).slug)
  // Her kök düzen yalnızca kendi dilindeki yazıyı gösterir; yanlış dil 404.
  const post = yaziDili(slug) === beklenenDil ? await yaziGetir(slug) : null

  if (!post) notFound()

  const kategoriAdi = labels[post.category ?? ''] ?? post.category ?? ''
  const dil = yaziDili(post.slug)
  const [ilgiliTestler, ilgiliYazilar] = await Promise.all([yaziIcinTestler(post.title, dil), benzerYazilar(post, dil)])
  const ceviri = ceviriSlug(post.slug)
  // Arayüz metinleri yazının diline göre. Türkçe yazılarda eskisiyle aynı.
  const t = METIN[dil]
  const en = dil === 'en'
  const kategoriEtiketi = en ? (KATEGORI_ADI.en[post.category ?? ''] ?? post.category) : labels[post.category]
  const kategoriYolu = en ? '/en' : `/${post.category}`

  return (
    // lang niteliği yazının dilini söyler; <html lang> zaten kök düzenden
    // doğru geliyor (tr ya da en), bu ek bir işaret.
    <article lang={dil} style={{ minHeight: '100vh' }}>
      <JsonLd veri={[
        makaleSemasi({
          baslik: post.meta_title?.trim() || post.title,
          aciklama: post.meta_description?.trim() || post.excerpt || '',
          yol: `/yazi/${post.slug}`,
          gorsel: coverUrl(post),
          yazar: post.author_name,
          yayinTarihi: post.created_at,
          guncellemeTarihi: post.updated_at ?? post.created_at,
          kategori: kategoriAdi,
          dil,
        }),
        kirintiSemasi([
          { ad: 'The Cultiva', yol: '/' },
          ...(post.category ? [{ ad: kategoriAdi, yol: `/${post.category}` }] : []),
          { ad: post.title, yol: `/yazi/${post.slug}` },
        ]),
      ]} />

      {/* Cover */}
      <div style={{
        height: '55vh', minHeight: 360,
        background: 'linear-gradient(135deg, #d4c0a0, #a08060)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Kapak <img> olarak: tarayıcı HTML'de hemen görüp öncelikle indirir; telefona küçük boyut gider */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverUrl(post)}
          srcSet={kapakSrcSet(coverUrl(post))}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(245,240,232,0.97) 100%)',
        }} />
        {/* Kategori badge */}
        <div style={{
          position: 'absolute', top: '2rem', left: '2.5rem',
          fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase',
          color: 'var(--terra)', background: 'rgba(245,240,232,0.9)',
          padding: '0.3rem 0.8rem', borderRadius: 50,
        }}>
          <Link href={kategoriYolu}>{kategoriEtiketi}</Link>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: '-4rem auto 0', padding: '0 2.5rem 6rem', position: 'relative', zIndex: 2 }}>
        <h1 style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', serif",
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          fontWeight: 400, lineHeight: 1.15, letterSpacing: '-0.01em',
          marginBottom: '1.2rem',
        }}>
          {post.title}
        </h1>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          {post.author_name && (
            <>
              <Link href={`/yazar/${authorSlug(post.author_name)}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--terra)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', color: 'white', fontWeight: 600, flexShrink: 0,
                }}>
                  {post.author_name.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 500, borderBottom: '1px solid rgba(139,38,53,0.3)' }}>
                  {post.author_name}
                </span>
              </Link>
              <span style={{ color: 'var(--border)' }}>·</span>
            </>
          )}
          <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
            {new Date(post.created_at).toLocaleDateString(tarihYerel(dil), { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
          {/* Yayından en az 3 gün sonra içerik değiştiyse güncelleme tarihini de göster. */}
          {post.updated_at && new Date(post.updated_at).getTime() - new Date(post.created_at).getTime() > 3 * 86400000 && (
            <>
              <span style={{ color: 'var(--border)' }}>·</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                {t.guncellendi}: {new Date(post.updated_at).toLocaleDateString(tarihYerel(dil), { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </>
          )}
          <span style={{ color: 'var(--border)' }}>·</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{post.read_time} {t.dkOkuma}</span>
        </div>

        {post.content ? (() => {
          // Yazı içi reklam: 2. paragraftan sonra, yalnızca yeterince uzun yazılarda
          const [bas, son] = ikiyeBol(cleanContent(post.content))
          return son ? (
            <>
              <div className="post-content" dangerouslySetInnerHTML={{ __html: bas }} />
              <AdBanner slot={REKLAM_SLOT.yaziIci} dil={dil} minHeight={250} />
              <div className="post-content" dangerouslySetInnerHTML={{ __html: son }} />
            </>
          ) : (
            <div className="post-content" dangerouslySetInnerHTML={{ __html: bas }} />
          )
        })() : (
          <p style={{ fontSize: '1.05rem', lineHeight: 1.85, color: 'var(--text)', fontStyle: 'italic' }}>
            {post.excerpt}
          </p>
        )}

        {/* Yazıyla ilgili testler: yazıdan teste köprü (dizi rehberi → karakter testi gibi) */}
        {ilgiliTestler.length > 0 && (
          <div style={{ marginTop: '2.5rem', padding: '1.3rem 1.4rem', borderRadius: 14, background: 'rgba(181,115,74,0.07)', border: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>{dil === 'en' ? 'Take the quiz' : 'Testi çöz'}</p>
            {ilgiliTestler.map(q => (
              <Link key={q.slug} href={testYolu(q.slug, dil)} style={{ display: 'block', fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.1rem', color: 'var(--text)', margin: '0.3rem 0' }}>
                {q.title} →
              </Link>
            ))}
          </div>
        )}

        {/* Yazı sonu reklamı */}
        <AdBanner slot={REKLAM_SLOT.yaziSonu} dil={dil} minHeight={250} style={{ margin: '3rem auto' }} />

        {/* Burç yazılarının sonunda astroloji araçları */}
        {post.category === 'astroloji' && dil === 'tr' && (
          <div style={{ marginTop: '2.5rem' }}><AstrolojiAraclari baslik="Kendi kartını, sayını ve uyumunu bul" /></div>
        )}

        {/* İlgili yazılar: eski yazılar da iç bağlantı alsın */}
        {ilgiliYazilar.length > 0 && (
          <div style={{ marginTop: '2.5rem' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.8rem' }}>{dil === 'en' ? 'Read next' : 'İlgili yazılar'}</p>
            {ilgiliYazilar.map(y => (
              <div key={y.slug} style={{ marginBottom: '1rem' }}>
                <Link href={`/yazi/${y.slug}`} style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.05rem', color: 'var(--text)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}>{y.title}</Link>
                {y.excerpt && <p style={{ fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.6, margin: '0.25rem 0 0' }}>{y.excerpt.slice(0, 140)}{y.excerpt.length > 140 ? '…' : ''}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Diğer dildeki sürüm */}
        {ceviri && (
          <div style={{ marginTop: '2.5rem', padding: '1rem 1.2rem', background: 'rgba(181,115,74,0.07)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <Link
              href={`/yazi/${ceviri.slug}`}
              hrefLang={ceviri.dil}
              style={{ fontSize: '0.85rem', color: 'var(--terra)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}
            >
              {ceviri.dil === 'en' ? 'Read this article in English →' : 'Bu yazıyı Türkçe oku →'}
            </Link>
          </div>
        )}

        {/* Back link */}
        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <Link href={kategoriYolu} style={{
            fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'var(--terra)', borderBottom: '1px solid rgba(181,115,74,0.3)',
          }}>
            ← {t.yazilarinaDon(labels[post.category])}
          </Link>
        </div>
      </div>
    </article>
  )
}
