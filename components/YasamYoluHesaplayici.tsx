'use client'
import { useState } from 'react'
import Link from 'next/link'
import { yasamYoluHesapla } from '@/lib/yasamYolu'
import { olay } from '@/lib/olcum'

export default function YasamYoluHesaplayici() {
  const [t, setT] = useState('')
  const [s, setS] = useState<ReturnType<typeof yasamYoluHesapla> | null>(null)
  const [kopya, setKopya] = useState(false)

  const hesapla = (e: React.FormEvent) => {
    e.preventDefault()
    if (!t) return
    const r = yasamYoluHesapla(t)
    setS(r)
    olay('yasam_yolu', { sayi: r.sayi.no })
  }
  const paylas = async () => {
    if (!s) return
    const metin = `Yaşam yolu sayım ${s.sayi.no}: ${s.sayi.ad}! Seninki kaç? https://www.thecultiva.com/yasam-yolu-sayisi`
    try {
      if (navigator.share) { await navigator.share({ text: metin }); return }
      await navigator.clipboard.writeText(metin); setKopya(true); setTimeout(() => setKopya(false), 2500)
    } catch { /* iptal */ }
  }

  return (
    <div>
      <form onSubmit={hesapla} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.75rem', color: 'var(--muted)' }}>Doğum tarihin
          <input type="date" required value={t} onChange={e => setT(e.target.value)} min="1900-01-01" max="2030-12-31" style={{ padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }} />
        </label>
        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--terra)', color: 'white', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>yaşam yolu sayımı hesapla</button>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: '0.7rem 0 0', textAlign: 'center' }}>Doğum tarihin hiçbir yere kaydedilmez.</p>
      </form>

      {s && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
            <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '4rem', lineHeight: 1, color: 'var(--terra)' }}>{s.sayi.no}</div>
            <div>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>yaşam yolu sayın</p>
              <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 400, margin: '0.2rem 0 0' }}>{s.sayi.ad}</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '0.9rem 0' }}>
            Gün {s.gun} + ay {s.ay} + yıl {s.yil} (yılın rakamları {s.yilToplam}) = {s.adimlar.join(' → ')}
          </p>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 0.8rem' }}>{s.sayi.ozet}</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '0 0 1rem' }}>Anahtar kelimeler: {s.sayi.anahtar.join(', ')}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" onClick={paylas} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{kopya ? 'kopyalandı' : 'sonucu paylaş'}</button>
            <Link href={`/yasam-yolu-sayisi/${s.sayi.slug}`} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: '1px solid var(--border)', color: 'var(--text)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>aşk, kariyer ve uyum →</Link>
          </div>
        </div>
      )}
    </div>
  )
}
