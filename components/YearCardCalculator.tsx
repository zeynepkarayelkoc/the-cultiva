'use client'
import { useState } from 'react'
import Link from 'next/link'
import { yearCard } from '@/lib/tarotYearCard'
import { YILLAR, VARSAYILAN_YIL } from '@/lib/yilKarti'
import { olay } from '@/lib/olcum'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export default function YearCardCalculator() {
  const [day, setDay] = useState('')
  const [month, setMonth] = useState('')
  const [year, setYear] = useState(String(VARSAYILAN_YIL))
  const [res, setRes] = useState<ReturnType<typeof yearCard> & { year: number; day: number; month: number } | null>(null)
  const [copied, setCopied] = useState(false)

  const calc = (e: React.FormEvent) => {
    e.preventDefault()
    if (!day || !month) return
    const r = yearCard(Number(month), Number(day), Number(year))
    setRes({ ...r, year: Number(year), day: Number(day), month: Number(month) })
    olay('yil_karti', { kart: r.card.no, yil: Number(year), lang: 'en' })
  }
  const share = async () => {
    if (!res) return
    const text = `My ${res.year} tarot year card is ${res.card.name}! What's yours? https://www.thecultiva.com/en/tarot-year-card`
    try {
      if (navigator.share) { await navigator.share({ text }); return }
      await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500)
    } catch { /* cancelled */ }
  }

  const sel: React.CSSProperties = { flex: 1, minWidth: 110, padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  const lab: React.CSSProperties = { flex: 1, minWidth: 110, display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.75rem', color: 'var(--muted)' }

  return (
    <div>
      <form onSubmit={calc} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
          <label style={lab}>Birth month
            <select required value={month} onChange={e => setMonth(e.target.value)} style={sel}>
              <option value="">month</option>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </label>
          <label style={lab}>Birth day
            <select required value={day} onChange={e => setDay(e.target.value)} style={sel}>
              <option value="">day</option>
              {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
            </select>
          </label>
          <label style={lab}>Year
            <select value={year} onChange={e => setYear(e.target.value)} style={sel}>
              {YILLAR.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
        </div>
        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--terra)', color: 'white', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>find my year card</button>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: '0.7rem 0 0', textAlign: 'center' }}>No birth year needed. Nothing is stored.</p>
      </form>

      {res && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1.4rem', alignItems: 'flex-start' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={res.card.image} alt={`${res.card.name} tarot card`} width={150} height={258} style={{ borderRadius: 10, boxShadow: '0 6px 20px rgba(0,0,0,0.15)', margin: '0 auto' }} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>your {res.year} year card</p>
            <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2rem', fontWeight: 400, margin: '0.3rem 0 0.4rem' }}>{res.card.no} · {res.card.name}</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '0 0 0.8rem' }}>{res.month} (month) + {res.day} (day) + {res.year} = {res.steps.join(' → ')}{res.steps.at(-1) === 22 ? ' → 0 (there is no card 22, so it counts as The Fool)' : ''}</p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 1rem' }}>{res.text}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button type="button" onClick={share} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{copied ? 'copied' : 'share result'}</button>
              <Link href={`/en/tarot-birth-card/${res.card.slug}#year-card`} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: '1px solid var(--border)', color: 'var(--text)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>full {res.card.name} meaning →</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
