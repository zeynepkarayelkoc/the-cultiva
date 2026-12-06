import { yaziDili } from '@/lib/translations'
import { createPublicClient, YAZI_LISTE_ALANLARI } from '@/lib/supabase/public'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { coverStyle } from '@/lib/coverUrl'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'
import Sayfalama from '@/components/Sayfalama'
import { dilim, sayfaYolu } from '@/lib/sayfalama'
import { Fragment } from 'react'
import { ListeReklami } from '@/components/AdBanner'
import AstrolojiAraclari from '@/components/AstrolojiAraclari'

export const valid =['yasam', 'seyahat', 'sanat', 'sinema', 'rehber', 'kitap', 'dizi', 'astroloji']
const labels: Record<string, string> = { yasam: 'yaşam', seyahat: 'seyahat', sanat: 'sanat', sinema: 'sinema', rehber: 'rehber', kitap: 'kitap', dizi: 'dizi', astroloji: 'astroloji' }

// Kategori sayfalarının arama sonucundaki açıklaması. Genel bir cümle yerine
// her kategoriye özel yazıldı, çünkü aynı açıklama Google'da tekrar sayılıyor.
const kategoriAciklama: Record<string, string> = {
  yasam: 'Gündelik hayatı daha iyi yaşamaya dair yazılar: alışkanlıklar, mekânlar, insanlar ve küçük ayrıntılar.',
  seyahat: 'Şehirler, rotalar ve yol notları. Gitmeden önce okunacak, döndükten sonra hatırlanacak seyahat yazıları.',
  sanat: 'Eserler, sanatçılar ve akımlar. Bir tabloya neden öyle baktığımızı anlatan sanat yazıları.',
  sinema: 'Filmler, yönetmenler ve sahneler üzerine yazılar. İzledikten sonra konuşmak isteyeceğin şeyler.',
  rehber: 'Adım adım anlatılan pratik rehberler. Nereden başlanır, neye dikkat edilir, ne işe yarar.',
  kitap: 'Kitaplar, yazarlar ve okuma notları. Ne okumalı sorusuna verilmiş uzun cevaplar.',
  dizi: 'Dizi rehberleri: oyuncular, karakterler ve kim kimin nesi. Sevdiğin dizinin dünyasını tek sayfada.',
  astroloji: 'Burç uyumu, tema kartı, 2027 yıl kartı, yaşam yolu sayısı, melek sayıları ve 12 burcun özellikleri. Eğlence amaçlı astroloji, tarot ve numeroloji.',
}

export async function kategoriMetadata(kategori: string, sayfa: number): Promise<Metadata> {
  if (!valid.includes(kategori)) return { title: 'Sayfa bulunamadı' }
  const ad = labels[kategori]
  const Ad = `${ad.charAt(0).toLocaleUpperCase('tr')}${ad.slice(1)}`
  return sayfaMetadata({
    baslik: kategori === 'astroloji' && sayfa === 1 ? 'Astroloji: Burç Uyumu, Tema Kartı ve Burç Özellikleri' : sayfa > 1 ? `${Ad} yazıları, sayfa ${sayfa}` : `${Ad} yazıları`,
    aciklama: kategoriAciklama[kategori] ?? '',
    yol: sayfaYolu(`/${kategori}`, sayfa),
  })
}
const colors: Record<string, string> = { yasam: '#d4c0a0', seyahat: '#a0b8c0', sanat: '#c0b0c8', sinema: '#b89aa8', rehber: '#a0c0a8', kitap: '#c8c0a0', dizi: '#b8a0a8', astroloji: '#a8a0c0' }

export async function KategoriListesi({ kategori, sayfa }: { kategori: string; sayfa: number }) {
  if (!valid.includes(kategori)) notFound()

  const supabase = createPublicClient(86400)
  const { data: tumu } = await supabase
    .from('posts')
    .select(YAZI_LISTE_ALANLARI)
    .eq('published', true)
    .eq('category', kategori)
    .order('created_at', { ascending: false })
  // İngilizce yazılar /en'de listeleniyor; Türkçe kategori sayfasında gösterme.
  const hepsi = (tumu ?? []).filter(p => yaziDili(p.slug) === 'tr')
  const { ogeler: posts, toplamSayfa } = dilim(hepsi, sayfa)
  if (sayfa > toplamSayfa) notFound()

  return (
    <div style={{ minHeight: '100vh' }}>
      <JsonLd veri={kirintiSemasi([
        { ad: 'The Cultiva', yol: '/' },
        { ad: labels[kategori], yol: `/${kategori}` },
      ])} />

      {/* Header */}
      <div className="section-pad" style={{
        padding: '5rem 2.5rem 3rem',
        background: `linear-gradient(135deg, ${colors[kategori]}44, var(--cream))`,
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: '0.8rem' }}>
            kategori
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1rem' }}>
            {labels[kategori]}
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            {hepsi.length} yazı{toplamSayfa > 1 ? ` · sayfa ${sayfa}/${toplamSayfa}` : ''}
          </p>
        </div>
      </div>

      {/* Posts */}
      <div className="section-pad" style={{ maxWidth: 1100, margin: '0 auto', padding: '4rem 2.5rem' }}>
        {kategori === 'astroloji' && sayfa === 1 && (
          <div style={{ marginBottom: '3rem' }}>
            <AstrolojiAraclari baslik="Hesapla, bul, paylaş" />
            <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '3rem 0 0' }}>Burç yazıları</h2>
          </div>
        )}
        {posts?.length === 0 ? (
          <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '4rem' }}>Henüz yazı yok.</p>
        ) : (
          <div className="post-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {posts?.map((post, i) => (
              <Fragment key={post.id}>
              <Link href={`/yazi/${post.slug}`} style={{
                background: 'white', borderRadius: 14, overflow: 'hidden',
                border: '1px solid var(--border)', display: 'block',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}>
                <div style={{
                  height: 200,
                  background: `linear-gradient(135deg, ${colors[kategori]}, #806040)`,
                  ...coverStyle(post),
                }} />
                <div style={{ padding: '1.4rem' }}>
                  <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 400, lineHeight: 1.35, marginBottom: '0.6rem' }}>
                    {post.title}
                  </h2>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '0.8rem' }}>
                    {post.excerpt}
                  </p>
                  <div style={{ fontSize: '0.65rem', color: 'var(--muted)', opacity: 0.6 }}>
                    {new Date(post.created_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })} · {post.read_time} dk okuma
                  </div>
                </div>
              </Link>
              <ListeReklami sira={i} toplam={posts.length} />
              </Fragment>
            ))}
          </div>
        )}
        <Sayfalama sayfa={sayfa} toplamSayfa={toplamSayfa} taban={`/${kategori}`} />
      </div>
    </div>
  )
}
