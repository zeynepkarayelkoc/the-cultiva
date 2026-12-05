'use client'
import { useState } from 'react'
import Link from 'next/link'
import { birthCard } from '@/lib/tarotBirthCard'
import { olay } from '@/lib/olcum'

/* English tarot birth card calculator (personal or relationship). Dates never leave the browser. */

type Result = ReturnType<typeof birthCard> & { mode: 'personal' | 'relationship'; dates: string[] }

const fmt = (iso: string) => { const [y, m, d] = iso.split('-'); return `${m}/${d}/${y}` }

export default function BirthCardCalculator() {
  const [mode, setMode] = useState<'personal' | 'relationship'>('personal')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [res, setRes] = useState<Result | null>(null)
  const [copied, setCopied] = useState(false)

  const calc = (e: React.FormEvent) => {
    e.preventDefault()
    if (!a || (mode === 'relationship' && !b)) return
    const dates = mode === 'relationship' ? [a, b] : [a]
    const r = birthCard(...dates)
    setRes({ ...r, mode, dates })
    olay('tema_karti', { tur: mode, kart: r.card.no, lang: 'en' })
  }

  const share = async () => {
    if (!res) return
    const text = res.mode === 'relationship'
      ? `Our relationship tarot card is ${res.card.name}! What's yours? https://www.thecultiva.com/en/tarot-birth-card`
      : `My tarot birth card is ${res.card.name}! What's yours? https://www.thecultiva.com/en/tarot-birth-card`
    try {
      if (navigator.share) { await navigator.share({ text }); return }
      await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500)
    } catch { /* cancelled */ }
  }

  const tab = (m: 'personal' | 'relationship', label: string) => (
    <button type="button" onClick={() => { setMode(m); setRes(null) }} style={{ flex: 1, padding: '0.7rem', borderRadius: 50, border: '1px solid var(--border)', background: mode === m ? 'var(--text)' : 'white', color: mode === m ? 'var(--bg)' : 'var(--text)', fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>{label}</button>
  )
  const inp: React.CSSProperties = { flex: 1, minWidth: 150, padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  const lab: React.CSSProperties = { flex: 1, minWidth: 150, display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.75rem', color: 'var(--muted)' }

  return (
    <div>
      <form onSubmit={calc} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          {tab('personal', 'Birth card')}
          {tab('relationship', 'Relationship card')}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
          <label style={lab}>{mode === 'relationship' ? 'Your date of birth' : 'Date of birth'}
            <input type="date" required value={a} onChange={e => setA(e.target.value)} min="1900-01-01" max="2030-12-31" style={inp} />
          </label>
          {mode === 'relationship' && (
            <label style={lab}>Their date of birth
              <input type="date" required value={b} onChange={e => setB(e.target.value)} min="1900-01-01" max="2030-12-31" style={inp} />
            </label>
          )}
        </div>
        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--terra)', color: 'white', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
          find my card
        </button>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: '0.7rem 0 0', textAlign: 'center' }}>Your dates are never stored; the calculation happens in your browser.</p>
      </form>

      {res && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1.4rem', alignItems: 'flex-start' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={res.card.image} alt={`${res.card.name} tarot card`} width={150} height={258} style={{ borderRadius: 10, boxShadow: '0 6px 20px rgba(0,0,0,0.15)', margin: '0 auto' }} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>{res.mode === 'relationship' ? 'your relationship card' : 'your birth card'}</p>
            <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2rem', fontWeight: 400, margin: '0.3rem 0 0.4rem' }}>{res.card.no} · {res.card.name}</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '0 0 0.8rem' }}>
              {res.dates.map(fmt).join(' + ')} → sum of digits {res.steps.join(' → ')}{res.steps.at(-1) === 22 ? ' → 0 (there is no card 22, so it counts as The Fool)' : ''}
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 0.8rem' }}>{res.mode === 'relationship' ? res.card.relationship : res.card.personal}</p>
            {res.mode === 'personal' && res.soul.no !== res.card.no && (
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '0 0 0.8rem' }}>Your soul card (the total reduced to a single digit): <Link href={`/en/tarot-birth-card/${res.soul.slug}`} style={{ color: 'var(--terra)' }}>{res.soul.no} · {res.soul.name}</Link></p>
            )}
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '0 0 1rem' }}>Keywords: {res.card.keywords.join(', ')}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button type="button" onClick={share} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{copied ? 'copied' : 'share result'}</button>
              <Link href={`/en/tarot-birth-card/${res.card.slug}`} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: '1px solid var(--border)', color: 'var(--text)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>{res.card.name} meaning →</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
