import type { Metadata } from 'next'
import Link from 'next/link'
import { BIRTH_CARDS } from '@/lib/tarotBirthCard'
import BirthCardCalculator from '@/components/BirthCardCalculator'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Tarot Birth Card Calculator: What Is My Tarot Card?',
    aciklama: 'Free tarot birth card calculator: enter your date of birth to find your Major Arcana birth card and soul card, or use two birthdays to find your relationship tarot card. How it works and all 22 meanings.',
    yol: '/en/tarot-birth-card',
    dil: 'en',
    dilAlternatifleri: { tr: '/tema-karti', en: '/en/tarot-birth-card' },
  })
}

const FAQ: [string, string][] = [
  ['How do I calculate my tarot birth card?', 'Add up every digit of your date of birth. If the total is higher than 22, add its digits together again. The number you end up with, from 0 to 21, matches one of the 22 Major Arcana cards. For example, March 15, 1989: 0+3+1+5+1+9+8+9 = 36, then 3+6 = 9, which is The Hermit.'],
  ['What is a relationship tarot card?', 'It is the same calculation with two birthdays: add up every digit of both dates together and reduce the total the same way. For February 14, 1995 and September 3, 1993: 31 + 34 = 65, then 6+5 = 11, which is Justice. The card describes the main theme of the bond between you.'],
  ['What is a soul card?', 'If you keep reducing your total until a single digit remains, you get your soul card. A total of 19 gives The Sun as the birth card and 1 + 9 = 10, 1 + 0 = 1, The Magician, as the soul card. When the total is already a single digit, both cards are the same.'],
  ['What if my total is exactly 22?', 'There is no card 22 in the Major Arcana, so a total of 22 is read as card 0, The Fool.'],
  ['Why do different calculators give different cards?', 'There is no single official formula. Some calculators add every digit, others add the month, day and year as whole numbers, which can give a different card between 10 and 21. Some decks also swap Strength (8) and Justice (11). This page adds every digit and uses the Rider-Waite order.'],
  ['Where does the birth card method come from?', 'The technique was popularised by American tarot author Mary K. Greer in Tarot for Your Self (1984) and Tarot Constellations (1987). In Turkish social media it went viral in 2026 as the "tema kartı" or theme card.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default function BirthCardPage() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Tarot birth card', yol: '/en/tarot-birth-card' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>tarot</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Tarot Birth Card Calculator</h1>
      <p style={p}>What is your tarot card? Enter your date of birth to see which of the 22 Major Arcana cards is your birth card, along with your soul card. Add a second birthday to find the tarot card of your relationship. The step-by-step method is explained below.</p>

      <BirthCardCalculator />

      <h2 style={h2}>What is a tarot birth card?</h2>
      <p style={p}>A tarot birth card combines tarot with numerology. The digits of your date of birth are added together and the result is matched to one of the 22 Major Arcana cards, numbered 0 to 21. The card is read as the main archetype or life theme you carry. The method was popularised in the 1980s by tarot author Mary K. Greer, and it recently went viral on Turkish social media as the &ldquo;theme card&rdquo;.</p>
      <p style={p}>There are two kinds. Your <strong>personal birth card</strong> comes from your own birthday. A <strong>relationship card</strong> comes from two birthdays added together and describes the theme of the bond between two people.</p>

      <h2 style={h2}>How to calculate your birth card</h2>
      <p style={p}><strong>Personal card:</strong> Write your birthday as digits and add them all. For March 15, 1989: 0 + 3 + 1 + 5 + 1 + 9 + 8 + 9 = 36. Since 36 is higher than 22, add its digits again: 3 + 6 = 9. Card 9 is <Link href="/en/tarot-birth-card/the-hermit" style={{ color: 'var(--terra)' }}>The Hermit</Link>.</p>
      <p style={p}><strong>Relationship card:</strong> Add every digit of both birthdays. For 02/14/1995 and 09/03/1993: 31 + 34 = 65, then 6 + 5 = 11, which is <Link href="/en/tarot-birth-card/justice" style={{ color: 'var(--terra)' }}>Justice</Link>.</p>
      <p style={p}>If the total is between 10 and 22, you stop there and take that card. A total of exactly 22 becomes card 0, <Link href="/en/tarot-birth-card/the-fool" style={{ color: 'var(--terra)' }}>The Fool</Link>.</p>

      <h2 style={h2}>All 22 birth cards and their meanings</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.6rem' }}>
        {BIRTH_CARDS.map(c => (
          <Link key={c.slug} href={`/en/tarot-birth-card/${c.slug}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--terra)', letterSpacing: '0.1em' }}>CARD {c.no}</span>
            <strong style={{ display: 'block', fontWeight: 500, marginTop: 2 }}>{c.name}</strong>
            <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>{c.keywords.slice(0, 2).join(', ')}</span>
          </Link>
        ))}
      </div>

      <h2 style={h2}>FAQ</h2>
      {FAQ.map(([q, a]) => (
        <div key={q} style={{ marginBottom: '1.1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{a}</p>
        </div>
      ))}

      <h2 style={h2}>More to explore</h2>
      <p style={p}>
        Check your <Link href="/en/zodiac-compatibility" style={{ color: 'var(--terra)' }}>zodiac compatibility</Link>, try the <Link href="/en/name-compatibility" style={{ color: 'var(--terra)' }}>name compatibility calculator</Link> or browse our <Link href="/en/quizzes/personality-quizzes" style={{ color: 'var(--terra)' }}>personality quizzes</Link>.
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Card meanings follow the symbolic tradition of tarot and are for entertainment, not predictions. Card images: Pamela Colman Smith, Rider-Waite deck (1909), public domain, via Wikimedia Commons.</p>
    </div>
  )
}
