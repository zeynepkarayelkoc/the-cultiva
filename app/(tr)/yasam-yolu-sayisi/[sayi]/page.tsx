import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SAYILAR, sayiBul } from '@/lib/yasamYolu'
import YasamYoluHesaplayici from '@/components/YasamYoluHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export function generateStaticParams() {
  return SAYILAR.map(s => ({ sayi: s.slug }))
}

type P = { params: Promise<{ sayi: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = sayiBul((await params).sayi)
  if (!s) return { title: 'Sayfa bulunamadı' }
  return sayfaMetadata({
    baslik: `Yaşam Yolu Sayısı ${s.no} Anlamı: Kişilik, Aşk ve Kariyer`,
    aciklama: `Yaşam yolu sayısı ${s.no} ne demek? ${s.no} sayısının kişilik özellikleri, aşkta ve kariyerde anlamı, güçlü yanları, zorlukları ve uyumlu olduğu sayılar.`,
    yol: `/yasam-yolu-sayisi/${s.slug}`,
    dilAlternatifleri: { tr: `/yasam-yolu-sayisi/${s.slug}`, en: `/en/life-path-number/${s.slug}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.2rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default async function YasamYoluDetay({ params }: P) {
  const s = sayiBul((await params).sayi)
  if (!s) notFound()
  const i = SAYILAR.indexOf(s)
  const onceki = SAYILAR[(i + SAYILAR.length - 1) % SAYILAR.length], sonraki = SAYILAR[(i + 1) % SAYILAR.length]
  const sss: [string, string][] = [
    [`Yaşam yolu sayısı ${s.no} ne demek?`, s.ozet],
    [`Yaşam yolu ${s.no} aşkta nasıldır?`, s.ask],
    [`Yaşam yolu ${s.no} hangi sayılarla uyumlu?`, `Geleneksel numeroloji yorumlarına göre ${s.no}, en çok ${s.uyumlu.join(', ')} sayılarıyla uyumlu kabul edilir.`],
  ]

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Yaşam yolu sayısı', yol: '/yasam-yolu-sayisi' }, { ad: `Yaşam yolu ${s.no}`, yol: `/yasam-yolu-sayisi/${s.slug}` }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: sss.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/yasam-yolu-sayisi" style={{ color: 'var(--terra)' }}>Yaşam yolu sayısı</Link> / {s.no}</nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
        <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '5rem', lineHeight: 1, color: 'var(--terra)' }}>{s.no}</div>
        <div>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>yaşam yolu sayısı</p>
          <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.7rem, 5vw, 2.4rem)', fontWeight: 400, margin: '0.2rem 0 0' }}>Yaşam Yolu Sayısı {s.no}: {s.ad.replace(/^Usta Sayı \d+: /, '')}</h1>
        </div>
      </div>
      <p style={{ ...p, marginTop: '1rem' }}>Anahtar kelimeler: {s.anahtar.join(', ')}</p>

      <h2 style={h2}>Kişilik</h2>
      <p style={p}>{s.ozet}</p>
      <h2 style={h2}>Aşkta yaşam yolu {s.no}</h2>
      <p style={p}>{s.ask}</p>
      <h2 style={h2}>Kariyer</h2>
      <p style={p}>{s.kariyer}</p>
      <h2 style={h2}>Güçlü yanlar ve zorluklar</h2>
      <p style={p}><strong>Güçlü yanlar:</strong> {s.guclu.join(', ')}.</p>
      <p style={p}><strong>Zorluklar:</strong> {s.zorluk.join(', ')}.</p>
      <h2 style={h2}>Uyumlu sayılar</h2>
      <p style={p}>{s.uyumlu.map((u, j) => <span key={u}>{j > 0 && ', '}<Link href={`/yasam-yolu-sayisi/${u}`} style={{ color: 'var(--terra)' }}>{u}</Link></span>)}</p>

      <h2 style={h2}>Sık sorulanlar</h2>
      {sss.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}

      <h2 style={h2}>Senin yaşam yolu sayın kaç?</h2>
      <YasamYoluHesaplayici />

      <p style={{ ...p, marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Link href={`/yasam-yolu-sayisi/${onceki.slug}`} style={{ color: 'var(--terra)' }}>← {onceki.no}</Link>
        <Link href="/tema-karti" style={{ color: 'var(--terra)' }}>Tema kartını da bul</Link>
        <Link href={`/yasam-yolu-sayisi/${sonraki.slug}`} style={{ color: 'var(--terra)' }}>{sonraki.no} →</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Numeroloji bilimsel bir yöntem değildir; yorumlar sembolik ve eğlence amaçlıdır.</p>
    </div>
  )
}
