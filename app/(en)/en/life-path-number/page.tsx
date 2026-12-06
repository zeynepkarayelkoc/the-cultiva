import type { Metadata } from 'next'
import Link from 'next/link'
import { LIFE_PATHS } from '@/lib/lifePath'
import LifePathCalculator from '@/components/LifePathCalculator'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Life Path Number Calculator: What Is My Life Path Number?',
    aciklama: 'Free life path number calculator: enter your date of birth to find your numerology life path number, from 1 to 9 and master numbers 11, 22 and 33, with personality, love, career and compatibility.',
    yol: '/en/life-path-number',
    dil: 'en',
    dilAlternatifleri: { tr: '/yasam-yolu-sayisi', en: '/en/life-path-number' },
  })
}

const FAQ: [string, string][] = [
  ['How do I calculate my life path number?', 'Reduce your birth day, month and year to single digits separately, then add them and reduce again. Master numbers 11, 22 and 33 are not reduced. For March 15, 1989: day 1+5 = 6, month 3, year 1+9+8+9 = 27 and 2+7 = 9. Then 6 + 3 + 9 = 18 and 1+8 = 9.'],
  ['What are master numbers?', '11, 22 and 33 are master numbers in numerology and are not reduced to a single digit. They are read as more intense, more demanding versions of their base numbers 2, 4 and 6.'],
  ['Why do different calculators give different results?', 'Some calculators add every digit of the date in one go. That usually gives the same result, but master numbers can get lost. This page uses the common method that reduces day, month and year separately and keeps master numbers.'],
  ['Is my life path number the same as my tarot birth card?', 'No, but they are related. Both come from the digits of your date of birth; the life path number reduces to 1-9 or a master number, while the tarot birth card reduces to one of the 22 Major Arcana cards.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const a: React.CSSProperties = { color: 'var(--terra)' }

export default function LifePathPage() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Life path number', yol: '/en/life-path-number' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>numerology</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Life Path Number Calculator</h1>
      <p style={p}>Numerology&apos;s core number: the life path number, calculated from your date of birth and said to describe the path you walk through life. Enter your birthday to see your number and what it means.</p>

      <LifePathCalculator />

      <h2 style={h2}>What is a life path number?</h2>
      <p style={p}>Numerology is an old tradition that gives symbolic meaning to numbers. In modern Western numerology the most important number is the life path number: it is calculated from the digits of your date of birth and is said to describe your character, tendencies and main life theme. The result is a number from 1 to 9 or a master number: 11, 22 or 33.</p>

      <h2 style={h2}>How to calculate it</h2>
      <p style={p}>Reduce the day, month and year separately, then add them. For March 15, 1989: day 1 + 5 = 6, month 3, year 1 + 9 + 8 + 9 = 27 and 2 + 7 = 9. Then 6 + 3 + 9 = 18 and 1 + 8 = 9. The life path number is <Link href="/en/life-path-number/9" style={a}>9</Link>. If 11, 22 or 33 appears along the way or as the result, it is not reduced further.</p>

      <h2 style={h2}>Life path number meanings</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.6rem' }}>
        {LIFE_PATHS.map(s => (
          <Link key={s.slug} href={`/en/life-path-number/${s.slug}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.6rem', color: 'var(--terra)' }}>{s.no}</span>
            <strong style={{ display: 'block', fontWeight: 500, marginTop: 2, fontSize: '0.88rem' }}>{s.name.replace(/^Master Number \d+: /, '')}</strong>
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
      <p style={p}>More tools: <Link href="/en/tarot-birth-card" style={a}>tarot birth card</Link>, <Link href="/en/tarot-year-card" style={a}>2027 tarot year card</Link>, <Link href="/en/angel-numbers" style={a}>angel numbers</Link>.</p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Numerology is not a science; readings are symbolic and for entertainment.</p>
    </div>
  )
}
