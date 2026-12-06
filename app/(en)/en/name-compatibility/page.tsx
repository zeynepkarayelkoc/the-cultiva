import type { Metadata } from 'next'
import Link from 'next/link'
import IsimUyumu from '@/components/IsimUyumu'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Name Compatibility Calculator: Love Test by Name',
    aciklama: 'Name compatibility calculator: type two names to see your love compatibility as a percentage and share the result. A free, just-for-fun love test.',
    yol: '/en/name-compatibility',
    dil: 'en',
    dilAlternatifleri: { tr: '/isim-uyumu', en: '/en/name-compatibility' },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.5rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const h3: React.CSSProperties = { fontSize: '0.95rem', fontWeight: 600, margin: '0 0 0.3rem' }

export default function NameCompatibility() {
  return (
    <div lang="en" style={{ maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Name compatibility', yol: '/en/name-compatibility' }])} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>love test</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Name Compatibility Calculator</h1>
      <p style={p}>Type your name and theirs to see your compatibility as a percentage. Share it with your partner or your friends and see who gets the highest match.</p>
      <IsimUyumu dil="en" />

      <h2 style={h2}>How does the name compatibility test work?</h2>
      <p style={p}>The score is calculated from the letters of both names: they are lower-cased, combined and turned into a fixed number, and shared letters nudge the score up a little. That is why the same two names always give the same result, whichever order you type them in.</p>
      <p style={p}>Of course, it is a game with no scientific basis. Real compatibility comes from listening, trust and being able to laugh together, but sharing the result is a great conversation starter.</p>

      <h2 style={h2}>FAQ</h2>
      <h3 style={h3}>Should I include surnames?</h3>
      <p style={p}>You can; spaces are kept and the result changes. Most people use first names only.</p>
      <h3 style={h3}>Are the names I type saved?</h3>
      <p style={p}>No. The calculation happens entirely in your browser; the names are not sent anywhere or stored.</p>
      <h3 style={h3}>Why do I get the same result every time?</h3>
      <p style={p}>Because the result is calculated from the names, not random. When a friend tries the names you shared, they see the same score.</p>

      <h2 style={h2}>Check your zodiac compatibility too</h2>
      <p style={p}>Want the astrological view? Try the <Link href="/en/zodiac-compatibility" style={{ color: 'var(--terra)' }}>zodiac compatibility calculator</Link>, find your <Link href="/en/tarot-birth-card" style={{ color: 'var(--terra)' }}>relationship tarot card</Link>, or take one of our <Link href="/en/quizzes/personality-quizzes" style={{ color: 'var(--terra)' }}>personality quizzes</Link>.</p>
    </div>
  )
}
