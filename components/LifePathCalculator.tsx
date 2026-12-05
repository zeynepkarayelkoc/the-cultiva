'use client'
import { useState } from 'react'
import Link from 'next/link'
import { lifePath } from '@/lib/lifePath'
import { olay } from '@/lib/olcum'

export default function LifePathCalculator() {
  const [d, setD] = useState('')
  const [r, setR] = useState<ReturnType<typeof lifePath> | null>(null)
  const [copied, setCopied] = useState(false)

  const calc = (e: React.FormEvent) => {
    e.preventDefault()
    if (!d) return
    const x = lifePath(d)
    setR(x)
    olay('yasam_yolu', { sayi: x.path.no, lang: 'en' })
  }
  const share = async () => {
    if (!r) return
    const text = `My life path number is ${r.path.no}: ${r.path.name}! What's yours? https://www.thecultiva.com/en/life-path-number`
    try {
      if (navigator.share) { await navigator.share({ text }); return }
      await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500)
    } catch { /* cancelled */ }
  }

  return (
    <div>
      <form onSubmit={calc} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.75rem', color: 'var(--muted)' }}>Date of birth
          <input type="date" required value={d} onChange={e => setD(e.target.value)} min="1900-01-01" max="2030-12-31" style={{ padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }} />
        </label>
        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--terra)', color: 'white', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>calculate my life path</button>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: '0.7rem 0 0', textAlign: 'center' }}>Your date of birth is never stored.</p>
      </form>

      {r && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
            <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '4rem', lineHeight: 1, color: 'var(--terra)' }}>{r.path.no}</div>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>your life path number</p>
              <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 400, margin: '0.2rem 0 0' }}>{r.path.name}</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '0.9rem 0' }}>Day {r.day} + month {r.month} + year {r.year} (year digits {r.yearDigits}) = {r.steps.join(' → ')}</p>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 0.8rem' }}>{r.path.summary}</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '0 0 1rem' }}>Keywords: {r.path.keywords.join(', ')}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" onClick={share} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{copied ? 'copied' : 'share result'}</button>
            <Link href={`/en/life-path-number/${r.path.slug}`} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: '1px solid var(--border)', color: 'var(--text)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>love, career and compatibility →</Link>
          </div>
        </div>
      )}
    </div>
  )
}
