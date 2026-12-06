import type { Metadata } from 'next'
import Link from 'next/link'
import AstrolojiAraclari from '@/components/AstrolojiAraclari'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Astrology, Tarot and Numerology Calculators',
    aciklama: 'Free tools: tarot birth card and 2027 year card, life path number, angel number meanings, zodiac compatibility and name compatibility.',
    yol: '/en/astrology',
    dil: 'en',
    dilAlternatifleri: { tr: '/astroloji', en: '/en/astrology' },
  })
}

export default function AstrologyHub() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Astrology', yol: '/en/astrology' }])} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>astrology · tarot</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Astrology, Tarot and Numerology Calculators</h1>
      <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 2rem' }}>Find your tarot birth card and 2027 year card, calculate your life path number, look up the angel numbers you keep seeing, check zodiac compatibility or put two names to the test. Everything is calculated in your browser and nothing is stored.</p>
      <AstrolojiAraclari dil="en" />
      <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '2.5rem 0 0' }}>Looking for something else? Try our <Link href="/en/quizzes/personality-quizzes" style={{ color: 'var(--terra)' }}>personality quizzes</Link> or the daily <Link href="/en/guess-the-painting" style={{ color: 'var(--terra)' }}>Guess the Painting</Link> game.</p>
      <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '1rem' }}>All results are for entertainment.</p>
    </div>
  )
}
