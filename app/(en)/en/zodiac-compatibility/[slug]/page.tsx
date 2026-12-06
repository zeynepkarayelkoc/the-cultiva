import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { signBySlug, parsePair, pairSlug, scores, label, pairText, signRanking, type Sign } from '@/lib/zodiac'
import { ciftSlug } from '@/lib/burclar'
import BurcHesaplayici from '@/components/BurcHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

/* /en/zodiac-compatibility/<a>-<b> (78 pairs) and /en/zodiac-compatibility/<sign> (12 signs). */

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ slug: string }> }
function resolve(slug: string): { kind: 'pair'; a: Sign; b: Sign } | { kind: 'sign'; a: Sign } | null {
  const s = signBySlug(slug); if (s) return { kind: 'sign', a: s }
  const p = parsePair(slug); return p ? { kind: 'pair', a: p[0], b: p[1] } : null
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  const r = resolve(slug)
  if (!r) return { title: 'Page not found' }
  if (r.kind === 'sign') {
    return sayfaMetadata({
      baslik: `${r.a.name} Compatibility: Best and Worst Matches`,
      aciklama: `Which signs is ${r.a.name} (${r.a.dates}) most compatible with in love and friendship? Compatibility scores with all 12 zodiac signs.`,
      yol: `/en/zodiac-compatibility/${r.a.slug}`, dil: 'en',
      dilAlternatifleri: { tr: `/burc-uyumu/${r.a.tr.slug}`, en: `/en/zodiac-compatibility/${r.a.slug}` },
    })
  }
  const { a, b } = r
  return sayfaMetadata({
    baslik: a === b ? `${a.name} and ${a.name} Compatibility in Love` : `${a.name} and ${b.name} Compatibility: Love, Friendship, Marriage`,
    aciklama: `${a.name} and ${b.name} compatibility: love, friendship, communication and trust scores, plus the strengths, challenges and advice for this match.`,
    yol: `/en/zodiac-compatibility/${pairSlug(a, b)}`, dil: 'en',
    dilAlternatifleri: { tr: `/burc-uyumu/${ciftSlug(a.tr, b.tr)}`, en: `/en/zodiac-compatibility/${pairSlug(a, b)}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.3rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const bar = (name: string, n: number) => (
  <div key={name} style={{ marginBottom: '0.7rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}><span>{name}</span><strong>{n}%</strong></div>
    <div style={{ height: 8, borderRadius: 8, background: 'var(--cream, #f0e9dc)' }}><div style={{ width: `${n}%`, height: '100%', borderRadius: 8, background: 'var(--terra)' }} /></div>
  </div>
)

export default async function ZodiacPair({ params }: P) {
  const { slug } = await params
  const r = resolve(slug)
  if (!r) notFound()

  if (r.kind === 'sign') {
    const a = r.a
    return (
      <div lang="en" style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
        <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Zodiac compatibility', yol: '/en/zodiac-compatibility' }, { ad: `${a.name} compatibility`, yol: `/en/zodiac-compatibility/${a.slug}` }])} />
        <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/en/zodiac-compatibility" style={{ color: 'var(--terra)' }}>Zodiac compatibility</Link> / {a.name}</nav>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, margin: '0 0 1rem' }}>{a.tr.simge} {a.name} Compatibility</h1>
        <p style={p}>{a.name} ({a.dates}) is a {a.element} sign with a {a.modality} modality, ruled by {a.ruler}. It is usually described as {a.traits}. {a.inLove} Its biggest challenge in relationships is {a.weakness}.</p>
        <h2 style={h2}>{a.name} compatibility with all 12 signs</h2>
        <ol style={{ paddingLeft: '1.3rem', margin: 0 }}>
          {signRanking(a).map(({ b, p: s }) => (
            <li key={b.slug} style={{ marginBottom: '0.5rem', fontSize: '0.93rem' }}>
              <Link href={`/en/zodiac-compatibility/${pairSlug(a, b)}`} style={{ color: 'var(--text)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}>{a.name} and {b.name}</Link>
              <span style={{ color: 'var(--muted)' }}> · {s.genel}% · {label(s.genel).toLowerCase()}</span>
            </li>
          ))}
        </ol>
        <h2 style={h2}>Compare two signs</h2>
        <BurcHesaplayici a={a.tr.slug} dil="en" />
        <p style={{ ...p, fontSize: '0.8rem', marginTop: '1.5rem' }}>Scores follow the traditional principles of Western astrology and are for entertainment.</p>
      </div>
    )
  }

  const { a, b } = r
  const canon = pairSlug(a, b)
  if (slug !== canon) permanentRedirect(`/en/zodiac-compatibility/${canon}`)
  const s = scores(a, b)
  const t = pairText(a, b)
  const same = a === b
  return (
    <div lang="en" style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Home', yol: '/en' }, { ad: 'Zodiac compatibility', yol: '/en/zodiac-compatibility' }, { ad: `${a.name} and ${b.name}`, yol: `/en/zodiac-compatibility/${canon}` }])} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}>
        <Link href="/en/zodiac-compatibility" style={{ color: 'var(--terra)' }}>Zodiac compatibility</Link> / <Link href={`/en/zodiac-compatibility/${a.slug}`} style={{ color: 'var(--terra)' }}>{a.name}</Link> / {b.name}
      </nav>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, margin: '0 0 0.6rem' }}>{a.tr.simge} {a.name} and {b.name} {b.tr.simge} Compatibility</h1>
      <p style={{ ...p, marginBottom: '1.5rem' }}>Love, friendship and communication compatibility between {a.name} ({a.element}, {a.dates}) and {same ? 'another ' : ''}{b.name} ({b.element}, {b.dates}).</p>

      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
          <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '3rem', lineHeight: 1 }}>{s.genel}%</div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terra)', marginTop: 6 }}>{label(s.genel)}</div>
        </div>
        {bar('Love', s.ask)}{bar('Friendship', s.arkadaslik)}{bar('Communication', s.iletisim)}{bar('Trust', s.guven)}
      </div>

      <h2 style={h2}>The {a.name} and {b.name} relationship</h2>
      <p style={p}>{t.intro}</p><p style={p}>{t.element}</p><p style={p}>{t.modality}</p>
      <h2 style={h2}>{same ? `${a.name} in love` : `${a.name} and ${b.name} in love`}</h2>
      {t.inLove.map((x, i) => <p key={i} style={p}>{x}</p>)}
      <h2 style={h2}>Strengths</h2>
      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>{t.strengths.map(x => <li key={x} style={{ ...p, marginBottom: '0.4rem' }}>{x}</li>)}</ul>
      <h2 style={h2}>Challenges</h2>
      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>{t.challenges.map(x => <li key={x} style={{ ...p, marginBottom: '0.4rem' }}>{x}</li>)}</ul>
      <h2 style={h2}>Advice</h2>
      <p style={p}>{t.advice}</p>

      <h2 style={h2}>Try another pair</h2>
      <BurcHesaplayici a={a.tr.slug} b={b.tr.slug} dil="en" />
      <p style={{ ...p, marginTop: '1.2rem' }}>
        <Link href={`/en/zodiac-compatibility/${a.slug}`} style={{ color: 'var(--terra)' }}>All {a.name} matches</Link>
        {!same && <> · <Link href={`/en/zodiac-compatibility/${b.slug}`} style={{ color: 'var(--terra)' }}>All {b.name} matches</Link></>}
        {' · '}<Link href="/en/name-compatibility" style={{ color: 'var(--terra)' }}>name compatibility</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Scores follow the traditional principles of Western astrology (elements, aspects, modalities) and are for entertainment.</p>
    </div>
  )
}
