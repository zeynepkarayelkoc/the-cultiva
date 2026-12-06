import type { Metadata } from 'next'
import Link from 'next/link'
import { ANGEL_NUMBERS } from '@/lib/angelNumbers'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Angel Numbers and Their Meanings: 111, 222, 333, 1111 Explained',
    aciklama: 'Angel numbers and meanings: what do repeating numbers like 111, 222, 333, 444, 555, 777 and 11:11 mean? Their general, love and career meanings in one place.',
    yol: '/en/angel-numbers',
    dil: 'en',
    dilAlternatifleri: { tr: '/melek-sayilari', en: '/en/angel-numbers' },
  })
}

const FAQ: [string, string][] = [
  ['What are angel numbers?', 'Angel numbers are repeating number sequences such as 111, 222 or 1111 that people notice again and again on clocks, licence plates, receipts or phones. They are believed to carry a message; interpretations are based on the basic meanings of numbers in numerology.'],
  ['Where do angel numbers come from?', 'The idea was popularised in the 2000s by American author Doreen Virtue and spread worldwide through social media. Its roots go back to the much older tradition of numerology.'],
  ['What does 11:11 mean?', '11:11 is the most popular angel number and is usually read as a door of opportunity, powerful intentions and a moment to make a wish.'],
  ['Are angel numbers real?', 'Angel numbers have no scientific basis. Seeing a number often usually happens because we start paying attention to it. Readings are symbolic and for entertainment, a prompt for reflection rather than a prediction.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const a: React.CSSProperties = { color: 'var(--terra)' }

export default function AngelNumbersPage() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Angel numbers', yol: '/en/angel-numbers' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>numerology</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Angel Numbers and Their Meanings</h1>
      <p style={p}>Always glancing at the clock at 11:11, or seeing 222 on licence plates? These repeating sequences are known as angel numbers. Pick the one you keep seeing and read its general, love and career meaning.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.6rem', marginTop: '1.5rem' }}>
        {ANGEL_NUMBERS.map(m => (
          <Link key={m.number} href={`/en/angel-numbers/${m.number}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.9rem 1rem', textDecoration: 'none', color: 'var(--text)', textAlign: 'center' }}>
            <span style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--terra)' }}>{m.number}</span>
            <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--muted)', marginTop: 4 }}>{m.title}</span>
          </Link>
        ))}
      </div>

      <h2 style={h2}>How are angel numbers interpreted?</h2>
      <p style={p}>Angel number readings build on the basic meanings of numbers in numerology: 1 for beginnings and willpower, 2 for harmony and partnership, 3 for creativity, 4 for order and effort, 5 for change, 6 for love and balance, 7 for wisdom, 8 for abundance and 9 for completion. When a number repeats, its meaning is thought to grow stronger. 0 stands for infinity and potential.</p>
      <p style={p}>When you see a number, it is often suggested that you notice what you were thinking or feeling at that moment. Keep in mind that once you start noticing a number, you will see it more often. Angel numbers work best as a small reminder to pause, not as a prediction.</p>

      <h2 style={h2}>FAQ</h2>
      {FAQ.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1.1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}
      <p style={p}>More tools: <Link href="/en/life-path-number" style={a}>life path number</Link>, <Link href="/en/tarot-birth-card" style={a}>tarot birth card</Link>, <Link href="/en/tarot-year-card" style={a}>2027 tarot year card</Link>.</p>
    </div>
  )
}
