import type { Metadata } from 'next'
import Link from 'next/link'
import { BIRTH_CARDS } from '@/lib/tarotBirthCard'
import YearCardCalculator from '@/components/YearCardCalculator'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Tarot Year Card Calculator 2027: What Is My Year Card?',
    aciklama: 'Free tarot year card calculator: enter your birth month and day to find your 2027 tarot year card. How the year card is calculated and what each of the 22 cards means for your year.',
    yol: '/en/tarot-year-card',
    dil: 'en',
    dilAlternatifleri: { tr: '/yil-karti', en: '/en/tarot-year-card' },
  })
}

const FAQ: [string, string][] = [
  ['How do I calculate my tarot year card?', 'Add your birth month, your birth day and the year you want to look at as whole numbers. If the total is higher than 22, add its digits, and repeat if needed. For March 15 in 2027: 3 + 15 + 2027 = 2045, then 2+0+4+5 = 11, which is Justice.'],
  ['Do I need my birth year?', 'No. The year card uses only your birth month, birth day and the year you are asking about. Your birth year is used for your tarot birth card instead.'],
  ['When does the year card start?', 'Sources differ: some count the year card from January 1, others from your birthday. Both are common, so use whichever feels more meaningful to you.'],
  ['What is the difference between a year card and a birth card?', 'Your birth card comes from your full date of birth and never changes. Your year card changes every year and describes that year\'s main theme.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const a: React.CSSProperties = { color: 'var(--terra)' }

export default function YearCardPage() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Tarot year card', yol: '/en/tarot-year-card' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>tarot</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Tarot Year Card Calculator</h1>
      <p style={p}>What theme will the new year bring you? Pick your birth month and day to find your 2027 tarot year card. You can also check 2026 and 2028.</p>

      <YearCardCalculator />

      <h2 style={h2}>What is a tarot year card?</h2>
      <p style={p}>A year card is the tarot card that describes the main theme of a given year. While your <Link href="/en/tarot-birth-card" style={a}>birth card</Link> stays the same for life, your year card is recalculated every year and lands on one of the 22 Major Arcana cards. The method comes from tarot author Mary K. Greer, who also popularised birth cards.</p>

      <h2 style={h2}>How to calculate your year card</h2>
      <p style={p}>Add your birth month, birth day and the year as whole numbers. For someone born on March 15, in 2027: 3 + 15 + 2027 = 2045. Since that is higher than 22, add the digits: 2 + 0 + 4 + 5 = 11. The year card is <Link href="/en/tarot-birth-card/justice#year-card" style={a}>Justice</Link>. A total of exactly 22 becomes card 0, The Fool.</p>

      <h2 style={h2}>What each card means as a year card</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.6rem' }}>
        {BIRTH_CARDS.map(c => (
          <Link key={c.slug} href={`/en/tarot-birth-card/${c.slug}#year-card`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--terra)', letterSpacing: '0.1em' }}>YEAR CARD {c.no}</span>
            <strong style={{ display: 'block', fontWeight: 500, marginTop: 2 }}>{c.name} year</strong>
          </Link>
        ))}
      </div>

      <h2 style={h2}>FAQ</h2>
      {FAQ.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1.1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}
      <p style={p}>More tools: <Link href="/en/tarot-birth-card" style={a}>tarot birth card</Link>, <Link href="/en/life-path-number" style={a}>life path number</Link>, <Link href="/en/angel-numbers" style={a}>angel numbers</Link>.</p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Year card readings follow the symbolic tradition of tarot and are for entertainment. Card images: Pamela Colman Smith, Rider-Waite deck (1909), public domain.</p>
    </div>
  )
}
