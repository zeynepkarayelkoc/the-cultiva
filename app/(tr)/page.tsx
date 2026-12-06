// Ana sayfa sık değişiyor ama her ziyarette sıfırdan üretilmesi gerekmiyor.
export const revalidate = 86400

import { yaziDili } from '@/lib/translations'
import AnaSayfaAraclari from '@/components/AnaSayfaAraclari'
import { createPublicClient, YAZI_LISTE_ALANLARI } from '@/lib/supabase/public'
import { coverUrl } from '@/lib/coverUrl'
import Link from 'next/link'
import type { Metadata } from 'next'
import WelcomeScreen from '@/components/WelcomeScreen'
import HeroSlider from '@/components/HeroSlider'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, siteSemasi } from '@/lib/seo'
import { siteAyarlari } from '@/lib/siteSettings'

export async function generateMetadata(): Promise<Metadata> {
  const a = await siteAyarlari()
  return sayfaMetadata({
    baslik: a.site_title,
    aciklama: a.site_description,
    yol: '/',
    // Ana sayfaların dil eşi: Google İngilizce arayana /en'i göstersin.
    dilAlternatifleri: { tr: '/', en: '/en', 'x-default': '/' },
  })
}

const categoryColors: Record<string, string> = {
  yasam: '#8b2635', seyahat: '#1e3a5f', sanat: '#5c3460',
  sinema: '#7a3b5c', rehber: '#2d5a3d', kitap: '#7a4f1a',
}
const categoryLabels: Record<string, string> = {
  yasam: 'yaşam', seyahat: 'seyahat', sanat: 'sanat',
  sinema: 'sinema', rehber: 'rehber', kitap: 'kitap', dizi: 'dizi', astroloji: 'astroloji',
}

const editorialCats = [
  { slug: 'yasam',   label: 'yaşam' },
  { slug: 'seyahat', label: 'seyahat' },
  { slug: 'sanat',   label: 'sanat' },
]

export default async function Home() {
  const supabase = createPublicClient(86400)
  // Yapısal veri de panelden yönetilen başlık/açıklamayı kullansın
  const ayar = await siteAyarlari()
  const { data: tumu } = await supabase
    .from('posts')
    .select(YAZI_LISTE_ALANLARI)
    .eq('published', true)
    .order('created_at', { ascending: false })
  // İngilizce yazılar /en'de listeleniyor; Türkçe ana sayfada gösterme.
  // (Panelden öne çıkarılan yazılar bu filtreye takılmaz.)
  // Dizi ve astroloji rehberleri aramadan trafik için var; ana sayfanın dergi kimliğine uymuyor, gösterme.
  const ANASAYFADA_GIZLI = ['dizi', 'astroloji']
  const posts = (tumu ?? []).filter(p => yaziDili(p.slug) === 'tr' && !ANASAYFADA_GIZLI.includes(p.category))

  // Öne çıkan yazılar + slider ayarı
  const [{ data: featuredPosts }, { data: sliderSetting }] = await Promise.all([
    supabase
      .from('posts')
      .select(YAZI_LISTE_ALANLARI)
      .eq('published', true)
      .eq('featured', true)
      .order('featured_order', { ascending: true })
      .limit(5),
    supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'slider_interval')
      .single(),
  ])

  // Slider: önce featured, yoksa en yeni 5
  const slides = (featuredPosts && featuredPosts.length > 0)
    ? featuredPosts
    : (posts?.slice(0, 5) ?? [])

  const sliderInterval = Number(sliderSetting?.value ?? 8000)
  const gridPosts = posts?.slice(5, 14) ?? []

  const byCategory = (cat: string) =>
    (posts ?? []).filter(p => p.category === cat).slice(0, 4)

  return (
    <>
      <JsonLd veri={siteSemasi(ayar.site_title, ayar.site_description)} />
      <WelcomeScreen />

      {/* ── TAM EKRAN HERO ── */}
      <HeroSlider slides={slides} interval={sliderInterval} />

      {/* Ana sayfada elle reklam yok: hero'nun hemen altı hem LCP'yi hem ilk izlenimi bozuyordu.
          Ana sayfadaki reklamları otomatik reklamlar (alt şerit) karşılıyor. */}

      {/* ── ARAÇ ŞERİDİ (tema kartı, yıl kartı, burç uyumu) ── */}
      <AnaSayfaAraclari />

      {/* ── EDİTORYAL KATEGORİ BÖLÜMÜ ── */}
      <section className="editorial-section">
        {editorialCats.map(({ slug, label }) => {
          const catPosts = byCategory(slug)
          const featured = catPosts[0]
          const rest = catPosts.slice(1)
          return (
            <div key={slug} className="editorial-col">
              {/* Başlık */}
              <div className="editorial-col-header">
                <h2 className="editorial-col-title">{label}</h2>
                <Link href={`/${slug}`} className="editorial-col-link" aria-label={`Tüm ${label} yazıları`}>
                  tümü →
                </Link>
              </div>
              <div className="editorial-col-divider" />

              {/* Featured görsel */}
              {featured && (
                <Link href={`/yazi/${featured.slug}`} className="editorial-img-link" aria-label={featured.title}>
                  <div
                    className="editorial-img"
                    style={{
                      backgroundImage: `url(${coverUrl({ ...featured, category: slug })})`,
                    }}
                  />
                </Link>
              )}

              {/* Yazı listesi */}
              <div className="editorial-list">
                {(featured ? [featured, ...rest] : rest).map((post, i) => (
                  <Link key={post.id} href={`/yazi/${post.slug}`} className="editorial-list-item">
                    <span className="editorial-list-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="editorial-list-title">{post.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {/* ── SON YAZILAR ── */}
      <section className="section-pad" style={{ padding: '5rem 2.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          marginBottom: '2.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem',
        }}>
          <h2 style={{ fontSize: '1.6rem', color: '#2a1f18', fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            Son Yazılar
          </h2>
          <Link href="/yasam" style={{ fontSize: '0.75rem', color: '#8b2635', letterSpacing: '0.08em' }}>
            tümünü gör →
          </Link>
        </div>
        <div className="post-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {gridPosts.map(post => (
            <Link key={post.id} href={`/yazi/${post.slug}`} className="card-hover" style={{
              background: 'white', borderRadius: 14, overflow: 'hidden',
              border: '1px solid var(--border)', display: 'block',
              boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
            }}>
              <div style={{
                height: 200,
                background: categoryColors[post.category] ?? '#8b2635',
                backgroundImage: `url(${coverUrl(post)})`,
                backgroundSize: 'cover', backgroundPosition: 'center',
              }} />
              <div style={{ padding: '1.2rem' }}>
                <span style={{
                  fontSize: '0.56rem', letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: categoryColors[post.category] ?? '#8b2635',
                  fontWeight: 700, display: 'block', marginBottom: '0.5rem',
                }}>
                  {categoryLabels[post.category]}
                </span>
                <h3 style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                  fontSize: '1rem', fontWeight: 400, lineHeight: 1.35,
                  marginBottom: '0.6rem', color: '#2a1f18',
                }}>
                  {post.title}
                </h3>
                <div style={{ fontSize: '0.65rem', color: '#9a8a7a' }}>
                  {new Date(post.created_at).toLocaleDateString('tr-TR', {
                    day: 'numeric', month: 'long', year: 'numeric',
                  })} · {post.read_time} dk
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </>
  )
}
