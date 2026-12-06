import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BIRTH_CARDS, cardBySlug } from '@/lib/tarotBirthCard'
import { YEAR_TEXT } from '@/lib/tarotYearCard'
import BirthCardCalculator from '@/components/BirthCardCalculator'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export function generateStaticParams() {
  return BIRTH_CARDS.map(c => ({ slug: c.slug }))
}

type P = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = cardBySlug((await params).slug)
  if (!c) return { title: 'Page not found' }
  return sayfaMetadata({
    baslik: `${c.name} Tarot Birth Card Meaning (Card ${c.no})`,
    aciklama: `${c.name} as your tarot birth card: what card ${c.no} means for your personality, as a relationship card and as your 2027 year card, plus its shadow side and advice.`,
    yol: `/en/tarot-birth-card/${c.slug}`,
    dil: 'en',
    dilAlternatifleri: { tr: `/tema-karti/${c.trSlug}`, en: `/en/tarot-birth-card/${c.slug}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.2rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default async function BirthCardDetail({ params }: P) {
  const c = cardBySlug((await params).slug)
  if (!c) notFound()
  const prev = BIRTH_CARDS[(c.no + 21) % 22], next = BIRTH_CARDS[(c.no + 1) % 22]
  const faq: [string, string][] = [
    [`What does it mean if ${c.name} is my birth card?`, c.personal],
    [`What does ${c.name} mean as a relationship card?`, c.relationship],
    [`What is the shadow side of ${c.name}?`, c.shadow],
    [`What does ${c.name} mean as a year card?`, YEAR_TEXT[c.no]],
  ]

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Tarot birth card', yol: '/en/tarot-birth-card' }, { ad: c.name, yol: `/en/tarot-birth-card/${c.slug}` }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/en/tarot-birth-card" style={{ color: 'var(--terra)' }}>Tarot birth card</Link> / {c.name}</nav>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.image} alt={`${c.name} tarot card, Rider-Waite deck`} width={170} height={292} style={{ borderRadius: 10, boxShadow: '0 6px 20px rgba(0,0,0,0.15)' }} />
        <div style={{ flex: 1, minWidth: 240 }}>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.5rem' }}>birth card {c.no}</p>
          <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, margin: '0 0 0.8rem' }}>{c.name} as a Birth Card</h1>
          <p style={{ ...p, margin: 0 }}>Major Arcana {c.no} · Keywords: {c.keywords.join(', ')}</p>
        </div>
      </div>

      <h2 style={h2}>{c.name} as your personal birth card</h2>
      <p style={p}>{c.personal}</p>
      <h2 style={h2}>{c.name} as a relationship card</h2>
      <p style={p}>{c.relationship}</p>
      <h2 style={h2}>Shadow side</h2>
      <p style={p}>{c.shadow}</p>
      <h2 style={h2}>The card&apos;s advice</h2>
      <p style={{ ...p, fontStyle: 'italic' }}>&ldquo;{c.advice}&rdquo;</p>

      <h2 id="year-card" style={h2}>{c.name} as your 2027 year card</h2>
      <p style={p}>{YEAR_TEXT[c.no]}</p>
      <p style={p}><Link href="/en/tarot-year-card" style={{ color: 'var(--terra)' }}>Calculate your 2027 year card →</Link></p>

      <h2 style={h2}>FAQ</h2>
      {faq.map(([q, a]) => (
        <div key={q} style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{a}</p>
        </div>
      ))}

      <h2 style={h2}>What is your birth card?</h2>
      <BirthCardCalculator />

      <p style={{ ...p, marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Link href={`/en/tarot-birth-card/${prev.slug}`} style={{ color: 'var(--terra)' }}>← {prev.no} {prev.name}</Link>
        <Link href="/en/tarot-birth-card" style={{ color: 'var(--terra)' }}>All 22 birth cards</Link>
        <Link href={`/en/tarot-birth-card/${next.slug}`} style={{ color: 'var(--terra)' }}>{next.no} {next.name} →</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Meanings follow the symbolic tradition of tarot and are for entertainment. Image: Pamela Colman Smith, Rider-Waite deck (1909), public domain, via Wikimedia Commons.</p>
    </div>
  )
}
