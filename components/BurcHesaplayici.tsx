'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BURCLAR, burcBul, ciftSlug } from '@/lib/burclar'

/* Burç uyumu hesaplayıcı: iki burç seç, çift sayfasına git. */
export default function BurcHesaplayici({ a: ilkA = 'koc', b: ilkB = 'akrep' }: { a?: string; b?: string }) {
  const [a, setA] = useState(ilkA)
  const [b, setB] = useState(ilkB)
  const router = useRouter()
  const sec: React.CSSProperties = { flex: 1, minWidth: 140, padding: '0.85rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  const git = () => { const x = burcBul(a), y = burcBul(b); if (x && y) router.push(`/burc-uyumu/${ciftSlug(x, y)}`) }
  return (
    <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem', alignItems: 'center' }}>
      <select aria-label="Senin burcun" value={a} onChange={e => setA(e.target.value)} style={sec}>
        {BURCLAR.map(x => <option key={x.slug} value={x.slug}>{x.simge} {x.ad}</option>)}
      </select>
      <span style={{ color: 'var(--terra)', fontSize: '1.2rem' }}>♥</span>
      <select aria-label="Onun burcu" value={b} onChange={e => setB(e.target.value)} style={sec}>
        {BURCLAR.map(x => <option key={x.slug} value={x.slug}>{x.simge} {x.ad}</option>)}
      </select>
      <button type="button" onClick={git} style={{ flexBasis: '100%', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
        uyumu hesapla
      </button>
    </div>
  )
}
