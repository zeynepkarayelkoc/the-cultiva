import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LIFE_PATHS, pathBySlug } from '@/lib/lifePath'
import LifePathCalculator from '@/components/LifePathCalculator'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export function generateStaticParams() {
  return LIFE_PATHS.map(s => ({ n: s.slug }))
}

type P = { params: Promise<{ n: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = pathBySlug((await params).n)
  if (!s) return { title: 'Page not found' }
  return sayfaMetadata({
    baslik: `Life Path Number ${s.no} Meaning: Personality, Love and Career`,
    aciklama: `What does life path number ${s.no} mean? Personality traits, love and career, strengths, challenges and the numbers ${s.no} is most compatible with.`,
    yol: `/en/life-path-number/${s.slug}`,
    dil: 'en',
    dilAlternatifleri: { tr: `/yasam-yolu-sayisi/${s.slug}`, en: `/en/life-path-number/${s.slug}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.2rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default async function LifePathDetail({ params }: P) {
  const s = pathBySlug((await params).n)
  if (!s) notFound()
  const i = LIFE_PATHS.indexOf(s)
  const prev = LIFE_PATHS[(i + LIFE_PATHS.length - 1) % LIFE_PATHS.length], next = LIFE_PATHS[(i + 1) % LIFE_PATHS.length]
  const faq: [string, string][] = [
    [`What does life path number ${s.no} mean?`, s.summary],
    [`What is life path ${s.no} like in love?`, s.love],
    [`Which numbers is life path ${s.no} compatible with?`, `In traditional numerology, ${s.no} is considered most compatible with ${s.compatible.join(', ')}.`],
  ]

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Life path number', yol: '/en/life-path-number' }, { ad: `Life path ${s.no}`, yol: `/en/life-path-number/${s.slug}` }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/en/life-path-number" style={{ color: 'var(--terra)' }}>Life path number</Link> / {s.no}</nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
        <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '5rem', lineHeight: 1, color: 'var(--terra)' }}>{s.no}</div>
        <div>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>life path number</p>
          <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.7rem, 5vw, 2.4rem)', fontWeight: 400, margin: '0.2rem 0 0' }}>Life Path Number {s.no}: {s.name.replace(/^Master Number \d+: /, '')}</h1>
        </div>
      </div>
      <p style={{ ...p, marginTop: '1rem' }}>Keywords: {s.keywords.join(', ')}</p>

      <h2 style={h2}>Personality</h2>
      <p style={p}>{s.summary}</p>
      <h2 style={h2}>Life path {s.no} in love</h2>
      <p style={p}>{s.love}</p>
      <h2 style={h2}>Career</h2>
      <p style={p}>{s.career}</p>
      <h2 style={h2}>Strengths and challenges</h2>
      <p style={p}><strong>Strengths:</strong> {s.strengths.join(', ')}.</p>
      <p style={p}><strong>Challenges:</strong> {s.challenges.join(', ')}.</p>
      <h2 style={h2}>Compatible numbers</h2>
      <p style={p}>{s.compatible.map((u, j) => <span key={u}>{j > 0 && ', '}<Link href={`/en/life-path-number/${u}`} style={{ color: 'var(--terra)' }}>{u}</Link></span>)}</p>

      <h2 style={h2}>FAQ</h2>
      {faq.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}

      <h2 style={h2}>What is your life path number?</h2>
      <LifePathCalculator />

      <p style={{ ...p, marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Link href={`/en/life-path-number/${prev.slug}`} style={{ color: 'var(--terra)' }}>← {prev.no}</Link>
        <Link href="/en/tarot-birth-card" style={{ color: 'var(--terra)' }}>Find your tarot birth card</Link>
        <Link href={`/en/life-path-number/${next.slug}`} style={{ color: 'var(--terra)' }}>{next.no} →</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Numerology is not a science; readings are symbolic and for entertainment.</p>
    </div>
  )
}
