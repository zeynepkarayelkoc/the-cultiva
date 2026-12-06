import type { Metadata } from 'next'
import Link from 'next/link'
import { SIGNS, ALL_PAIRS, scores, pairSlug } from '@/lib/zodiac'
import BurcHesaplayici from '@/components/BurcHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Zodiac Compatibility Calculator: Which Signs Match?',
    aciklama: 'Zodiac compatibility calculator: pick two signs and see love, friendship, communication and trust scores for all 78 star sign pairs, from Aries to Pisces.',
    yol: '/en/zodiac-compatibility',
    dil: 'en',
    dilAlternatifleri: { tr: '/burc-uyumu', en: '/en/zodiac-compatibility' },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default function ZodiacCompatibility() {
  const top = ALL_PAIRS.filter(([a, b]) => a !== b).map(([a, b]) => ({ a, b, g: scores(a, b).genel })).sort((x, y) => y.g - x.g).slice(0, 10)
  return (
    <div lang="en" style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Zodiac compatibility', yol: '/en/zodiac-compatibility' }])} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>astrology</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Zodiac Compatibility Calculator</h1>
      <p style={p}>Pick two signs to see their love, friendship, communication and trust compatibility, plus the strengths and challenges of the match. The scores follow the traditional principles of Western astrology: the angle between two signs, their elements and their modalities.</p>
      <BurcHesaplayici dil="en" />

      <h2 style={h2}>Compatibility by sign</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.6rem' }}>
        {SIGNS.map(s => (
          <Link key={s.slug} href={`/en/zodiac-compatibility/${s.slug}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontSize: '1.3rem', marginRight: 6 }}>{s.tr.simge}</span><strong style={{ fontWeight: 500 }}>{s.name}</strong>
            <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--muted)', marginTop: 2 }}>{s.dates}</span>
          </Link>
        ))}
      </div>

      <h2 style={h2}>Most compatible zodiac pairs</h2>
      <ol style={{ paddingLeft: '1.3rem', margin: 0 }}>
        {top.map(({ a, b, g }) => (
          <li key={a.slug + b.slug} style={{ marginBottom: '0.4rem', fontSize: '0.92rem' }}>
            <Link href={`/en/zodiac-compatibility/${pairSlug(a, b)}`} style={{ color: 'var(--text)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}>{a.name} and {b.name} compatibility</Link>
            <span style={{ color: 'var(--muted)' }}> · {g}%</span>
          </li>
        ))}
      </ol>

      <h2 style={h2}>How is zodiac compatibility calculated?</h2>
      <p style={p}>Astrologers read compatibility mainly through three things. First, the <strong>element</strong>: fire (Aries, Leo, Sagittarius), earth (Taurus, Virgo, Capricorn), air (Gemini, Libra, Aquarius) and water (Cancer, Scorpio, Pisces). Signs of the same element understand each other easily, and fire with air or earth with water are considered supportive pairs.</p>
      <p style={p}>Second, the <strong>aspect</strong>, or the angle between the signs: signs four places apart (a trine) are the most harmonious, signs three places apart (a square) the most challenging, and opposite signs attract and test each other at once. Third, the <strong>modality</strong>: cardinal signs initiate, fixed signs sustain, mutable signs adapt.</p>
      <p style={p}>These scores are calculated from those traditional rules and are for fun. Real relationships are made by two people&apos;s effort, communication and respect; no sign combination decides a relationship on its own.</p>
      <p style={p}>Curious about names instead of stars? Try our <Link href="/en/name-compatibility" style={{ color: 'var(--terra)' }}>name compatibility calculator</Link>, find your <Link href="/en/tarot-birth-card" style={{ color: 'var(--terra)' }}>tarot birth card</Link>, or explore our <Link href="/en/quizzes/personality-quizzes" style={{ color: 'var(--terra)' }}>personality quizzes</Link>.</p>
    </div>
  )
}
