'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BURCLAR, burcBul, ciftSlug } from '@/lib/burclar'
import { signOf, pairSlug } from '@/lib/zodiac'

/* Burç uyumu hesaplayıcı: iki burç seç, çift sayfasına git. a/b her zaman Türkçe slug (koc, akrep). */
export default function BurcHesaplayici({ a: ilkA = 'koc', b: ilkB = 'akrep', dil = 'tr' }: { a?: string; b?: string; dil?: 'tr' | 'en' }) {
  const en = dil === 'en'
  const [a, setA] = useState(ilkA)
  const [b, setB] = useState(ilkB)
  const router = useRouter()
  const sec: React.CSSProperties = { flex: 1, minWidth: 140, padding: '0.85rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  const git = () => {
    const x = burcBul(a), y = burcBul(b)
    if (!x || !y) return
    router.push(en ? `/en/zodiac-compatibility/${pairSlug(signOf(x), signOf(y))}` : `/burc-uyumu/${ciftSlug(x, y)}`)
  }
  const ad = (slug: string) => { const b = burcBul(slug)!; return en ? signOf(b).name : b.ad }
  return (
    <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem', alignItems: 'center' }}>
      <select aria-label={en ? 'Your sign' : 'Senin burcun'} value={a} onChange={e => setA(e.target.value)} style={sec}>
        {BURCLAR.map(x => <option key={x.slug} value={x.slug}>{x.simge} {ad(x.slug)}</option>)}
      </select>
      <span style={{ color: 'var(--terra)', fontSize: '1.2rem' }}>♥</span>
      <select aria-label={en ? 'Their sign' : 'Onun burcu'} value={b} onChange={e => setB(e.target.value)} style={sec}>
        {BURCLAR.map(x => <option key={x.slug} value={x.slug}>{x.simge} {ad(x.slug)}</option>)}
      </select>
      <button type="button" onClick={git} style={{ flexBasis: '100%', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
        {en ? 'check compatibility' : 'uyumu hesapla'}
      </button>
    </div>
  )
}
