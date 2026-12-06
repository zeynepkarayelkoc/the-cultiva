import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ANGEL_NUMBERS, angelBy } from '@/lib/angelNumbers'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export function generateStaticParams() {
  return ANGEL_NUMBERS.map(m => ({ n: m.number }))
}

type P = { params: Promise<{ n: string }> }

const clock = (s: string) => s.length === 4 ? `${s.slice(0, 2)}:${s.slice(2)}` : null

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = angelBy((await params).n)
  if (!m) return { title: 'Page not found' }
  const c = clock(m.number)
  return sayfaMetadata({
    baslik: `${m.number} Angel Number Meaning: What Does Seeing ${c ?? m.number} Mean?`,
    aciklama: `What does ${m.number} mean? The meaning of angel number ${m.number}${c ? `, seeing ${c} on the clock` : ''}, and what it means for love and career. ${m.title}.`,
    yol: `/en/angel-numbers/${m.number}`,
    dil: 'en',
    dilAlternatifleri: { tr: `/melek-sayilari/${m.number}`, en: `/en/angel-numbers/${m.number}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.2rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default async function AngelNumberDetail({ params }: P) {
  const m = angelBy((await params).n)
  if (!m) notFound()
  const c = clock(m.number)
  const i = ANGEL_NUMBERS.indexOf(m)
  const prev = ANGEL_NUMBERS[(i + ANGEL_NUMBERS.length - 1) % ANGEL_NUMBERS.length], next = ANGEL_NUMBERS[(i + 1) % ANGEL_NUMBERS.length]
  const faq: [string, string][] = [
    [`What does ${m.number} mean?`, m.meaning],
    [`What does ${m.number} mean in love?`, m.love],
    ...(c ? [[`What does it mean to see ${c} on the clock?`, `Seeing ${c} is read the same way as angel number ${m.number}: ${m.title.toLowerCase()}. ${m.message}`] as [string, string]] : []),
  ]

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Angel numbers', yol: '/en/angel-numbers' }, { ad: m.number, yol: `/en/angel-numbers/${m.number}` }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, x]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: x } })) }} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/en/angel-numbers" style={{ color: 'var(--terra)' }}>Angel numbers</Link> / {m.number}</nav>
      <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '4.5rem', lineHeight: 1, color: 'var(--terra)' }}>{m.number}</div>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.7rem, 5vw, 2.4rem)', fontWeight: 400, margin: '0.5rem 0 0.6rem' }}>Angel Number {m.number}: {m.title}</h1>
      <p style={p}>Keywords: {m.keywords.join(', ')}</p>

      <h2 style={h2}>What does {m.number} mean?</h2>
      <p style={p}>{m.meaning}</p>
      {c && <><h2 style={h2}>Seeing {c} on the clock</h2><p style={p}>Glancing at the clock and seeing {c} is read the same way as angel number {m.number}. If you keep landing on this time, it is often suggested that you notice the thought on your mind at that moment.</p></>}
      <h2 style={h2}>{m.number} in love</h2>
      <p style={p}>{m.love}</p>
      <h2 style={h2}>{m.number} for career and money</h2>
      <p style={p}>{m.career}</p>
      <h2 style={h2}>The message</h2>
      <p style={{ ...p, fontStyle: 'italic' }}>&ldquo;{m.message}&rdquo;</p>

      <h2 style={h2}>FAQ</h2>
      {faq.map(([q, x]) => (
        <div key={q} style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{x}</p>
        </div>
      ))}

      <h2 style={h2}>Other angel numbers</h2>
      <p style={{ ...p, display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1rem' }}>
        {ANGEL_NUMBERS.filter(x => x !== m).map(x => <Link key={x.number} href={`/en/angel-numbers/${x.number}`} style={{ color: 'var(--terra)' }}>{x.number}</Link>)}
      </p>
      <p style={{ ...p, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Link href={`/en/angel-numbers/${prev.number}`} style={{ color: 'var(--terra)' }}>← {prev.number}</Link>
        <Link href="/en/life-path-number" style={{ color: 'var(--terra)' }}>Calculate your life path number</Link>
        <Link href={`/en/angel-numbers/${next.number}`} style={{ color: 'var(--terra)' }}>{next.number} →</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Angel numbers have no scientific basis; readings are symbolic and for entertainment.</p>
    </div>
  )
}
