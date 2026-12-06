import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { KARTLAR, kartBul } from '@/lib/temaKarti'
import { cardByTrSlug } from '@/lib/tarotBirthCard'
import { YIL_METNI } from '@/lib/yilKarti'
import TemaKartiHesaplayici from '@/components/TemaKartiHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export function generateStaticParams() {
  return KARTLAR.map(k => ({ slug: k.slug }))
}

type P = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const k = kartBul((await params).slug)
  if (!k) return { title: 'Sayfa bulunamadı' }
  return sayfaMetadata({
    baslik: `Tema Kartı ${k.no}: ${k.ad} Kartı Ne Demek?`,
    aciklama: `Tema kartı ${k.no} ${k.ad} ne demek? ${k.ad} kartının kişisel tema kartı, ilişki tema kartı ve 2027 yıl kartı olarak anlamı, gölge yanı ve tavsiyesi.`,
    yol: `/tema-karti/${k.slug}`,
    dilAlternatifleri: { tr: `/tema-karti/${k.slug}`, en: `/en/tarot-birth-card/${cardByTrSlug(k.slug)!.slug}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.2rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default async function TemaKartiDetay({ params }: P) {
  const k = kartBul((await params).slug)
  if (!k) notFound()
  const onceki = KARTLAR[(k.no + 21) % 22], sonraki = KARTLAR[(k.no + 1) % 22]
  const sss: [string, string][] = [
    [`Tema kartı ${k.no} ne demek?`, `Tema kartı ${k.no}, Büyük Arkana'nın ${k.ad} (${k.en}) kartıdır. ${k.kisisel.split('. ').slice(1, 2).join('')}.`],
    [`İlişki tema kartı ${k.no} ne demek?`, k.iliski],
    [`${k.ad} kartının gölge yanı nedir?`, k.golge],
    [`Yıl kartı ${k.no} ne demek?`, YIL_METNI[k.no]],
  ]

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Tema kartı', yol: '/tema-karti' }, { ad: `${k.no} ${k.ad}`, yol: `/tema-karti/${k.slug}` }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/tema-karti" style={{ color: 'var(--terra)' }}>Tema kartı</Link> / {k.no} {k.ad}</nav>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={k.gorsel} alt={`${k.ad} (${k.en}) tarot kartı, Rider-Waite destesi`} width={170} height={292} style={{ borderRadius: 10, boxShadow: '0 6px 20px rgba(0,0,0,0.15)' }} />
        <div style={{ flex: 1, minWidth: 240 }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.5rem' }}>tema kartı {k.no}</p>
          <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, margin: '0 0 0.8rem' }}>{k.ad} Kartı</h1>
          <p style={{ ...p, margin: '0 0 0.5rem' }}>{k.en} · Büyük Arkana {k.no}</p>
          <p style={{ ...p, margin: 0 }}>Anahtar kelimeler: {k.anahtar.join(', ')}</p>
        </div>
      </div>

      <h2 style={h2}>Kişisel tema kartı olarak {k.ad}</h2>
      <p style={p}>{k.kisisel}</p>
      <h2 style={h2}>İlişki tema kartı {k.no}: {k.ad}</h2>
      <p style={p}>{k.iliski}</p>
      <h2 style={h2}>Gölge yanı</h2>
      <p style={p}>{k.golge}</p>
      <h2 style={h2}>Kartın tavsiyesi</h2>
      <p style={{ ...p, fontStyle: 'italic' }}>“{k.tavsiye}”</p>

      <h2 id="yil-karti" style={h2}>Yıl kartı olarak {k.ad}: 2027&apos;de seni ne bekliyor?</h2>
      <p style={p}>{YIL_METNI[k.no]}</p>
      <p style={p}><Link href="/yil-karti" style={{ color: 'var(--terra)' }}>2027 yıl kartını hesapla →</Link></p>

      <h2 style={h2}>Sık sorulanlar</h2>
      {sss.map(([q, a]) => (
        <div key={q} style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{a}</p>
        </div>
      ))}

      <h2 style={h2}>Senin tema kartın ne?</h2>
      <TemaKartiHesaplayici />

      <p style={{ ...p, marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Link href={`/tema-karti/${onceki.slug}`} style={{ color: 'var(--terra)' }}>← {onceki.no} {onceki.ad}</Link>
        <Link href="/tema-karti" style={{ color: 'var(--terra)' }}>22 tema kartı</Link>
        <Link href={`/tema-karti/${sonraki.slug}`} style={{ color: 'var(--terra)' }}>{sonraki.no} {sonraki.ad} →</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Yorumlar tarotun sembolik geleneğine dayanır ve eğlence amaçlıdır. Görsel: Pamela Colman Smith, Rider-Waite destesi (1909), kamu malı, Wikimedia Commons.</p>
    </div>
  )
}
