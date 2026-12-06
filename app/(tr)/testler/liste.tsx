import { testListesi } from '@/lib/testVeri'
import Link from 'next/link'
import type { Metadata } from 'next'
import { coverStyle } from '@/lib/coverUrl'
import { sayfaMetadata } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Sayfalama from '@/components/Sayfalama'
import { dilim, sayfaYolu } from '@/lib/sayfalama'
import { dilKategorileri, kategoriYolu } from '@/lib/testKategori'
import { ARACLAR_TR } from '@/components/AstrolojiAraclari'
import { Fragment } from 'react'
import { ListeReklami } from '@/components/AdBanner'

export async function testlerMetadata(sayfa: number): Promise<Metadata> {
  return sayfaMetadata({
    baslik: sayfa > 1 ? `Testler ve Quizler, sayfa ${sayfa}` : 'Testler ve Quizler: Kişilik Testleri, Bilgi Yarışmaları',
    aciklama: 'Ücretsiz testler ve quizler: dizi karakter testleri, kişilik testleri, genel kültür ve futbol quizleri, bilgi yarışması soruları. Üye olmadan çöz, sonucunu paylaş.',
    yol: sayfaYolu('/testler', sayfa),
  })
}

export async function TestlerListesi({ sayfa }: { sayfa: number }) {
  // Yalnızca Türkçe testler; İngilizceler /en/quizzes'te.
  const tumu = await testListesi('tr')
  const { ogeler: liste, toplamSayfa } = dilim(tumu, sayfa)
  if (sayfa > toplamSayfa) notFound()

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, marginBottom: '0.4rem' }}>
            Testler
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', margin: 0 }}>
            Bilgini sına, kendini keşfet, sıralamaya gir.
          </p>
        </div>
        <Link href="/testler/siralama" style={{
          fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase',
          color: 'var(--terra)', border: '1px solid var(--border)', borderRadius: 50,
          padding: '0.55rem 1.2rem', textDecoration: 'none', whiteSpace: 'nowrap',
        }}>
          şampiyonluk tablosu →
        </Link>
      </div>

      {/* Kategori sayfaları (lib/testKategori.ts) */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '-1rem 0 2.2rem' }}>
        {dilKategorileri('tr').map(k => (
          <Link key={k.tur} href={kategoriYolu(k)} style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', borderRadius: 50, border: '1px solid var(--border)', background: 'white', color: 'var(--text)', textDecoration: 'none' }}>{k.ad}</Link>
        ))}
        {ARACLAR_TR.map(({ href: h, baslik: ad }) => (
          <Link key={h} href={h} style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', borderRadius: 50, border: '1px solid var(--border)', background: 'var(--cream, #f5f0e8)', color: 'var(--text)', textDecoration: 'none' }}>{ad}</Link>
        ))}
      </div>

      {liste.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>Henüz yayında test yok.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {liste.map((q, i) => (
            <Fragment key={q.id}>
            <Link href={`/test/${q.slug}`} style={{
              background: '#fff', borderRadius: 14, overflow: 'hidden',
              border: '1px solid var(--border)', display: 'block', textDecoration: 'none', color: 'inherit',
            }}>
              <div style={{ height: 170, ...coverStyle({ cover_url: q.cover_url, category: q.category }) }} />
              <div style={{ padding: '1.3rem' }}>
                <span style={{
                  display: 'inline-block', fontSize: '0.58rem', letterSpacing: '0.2em',
                  textTransform: 'uppercase', color: 'var(--terra)', fontWeight: 700, marginBottom: '0.6rem',
                }}>
                  {q.type === 'bilgi' ? 'bilgi testi' : 'kişilik testi'}
                </span>
                <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.15rem', fontWeight: 400, lineHeight: 1.35, marginBottom: '0.5rem' }}>
                  {q.title}
                </h2>
                {q.description && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.65, marginBottom: '0.8rem' }}>
                    {q.description.slice(0, 96)}{q.description.length > 96 ? '…' : ''}
                  </p>
                )}
                <div style={{ fontSize: '0.7rem', color: 'var(--muted)', opacity: 0.7 }}>
                  {q.play_count.toLocaleString('tr-TR')} kişi çözdü
                </div>
              </div>
            </Link>
            <ListeReklami sira={i} toplam={liste.length} />
            </Fragment>
          ))}
        </div>
      )}
      <Sayfalama sayfa={sayfa} toplamSayfa={toplamSayfa} taban="/testler" />
    </div>
  )
}
