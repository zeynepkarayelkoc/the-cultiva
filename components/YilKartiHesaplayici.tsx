'use client'
import { useState } from 'react'
import Link from 'next/link'
import { yilKartiHesapla, YILLAR, VARSAYILAN_YIL } from '@/lib/yilKarti'
import { olay } from '@/lib/olcum'

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']

export default function YilKartiHesaplayici() {
  const [gun, setGun] = useState('')
  const [ay, setAy] = useState('')
  const [yil, setYil] = useState(String(VARSAYILAN_YIL))
  const [sonuc, setSonuc] = useState<ReturnType<typeof yilKartiHesapla> & { yil: number; gun: number; ay: number } | null>(null)
  const [kopya, setKopya] = useState(false)

  const hesapla = (e: React.FormEvent) => {
    e.preventDefault()
    if (!gun || !ay) return
    const s = yilKartiHesapla(Number(ay), Number(gun), Number(yil))
    setSonuc({ ...s, yil: Number(yil), gun: Number(gun), ay: Number(ay) })
    olay('yil_karti', { kart: s.kart.no, yil: Number(yil) })
  }

  const paylas = async () => {
    if (!sonuc) return
    const metin = `${sonuc.yil} yıl kartım ${sonuc.kart.no} ${sonuc.kart.ad} çıktı! Seninki ne? https://www.thecultiva.com/yil-karti`
    try {
      if (navigator.share) { await navigator.share({ text: metin }); return }
      await navigator.clipboard.writeText(metin); setKopya(true); setTimeout(() => setKopya(false), 2500)
    } catch { /* iptal */ }
  }

  const sec: React.CSSProperties = { flex: 1, minWidth: 110, padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  const etiket: React.CSSProperties = { flex: 1, minWidth: 110, display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.75rem', color: 'var(--muted)' }

  return (
    <div>
      <form onSubmit={hesapla} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
          <label style={etiket}>Doğum günün
            <select required value={gun} onChange={e => setGun(e.target.value)} style={sec}>
              <option value="">gün</option>
              {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
            </select>
          </label>
          <label style={etiket}>Doğum ayın
            <select required value={ay} onChange={e => setAy(e.target.value)} style={sec}>
              <option value="">ay</option>
              {AYLAR.map((a, i) => <option key={a} value={i + 1}>{a}</option>)}
            </select>
          </label>
          <label style={etiket}>Hangi yıl?
            <select value={yil} onChange={e => setYil(e.target.value)} style={sec}>
              {YILLAR.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
        </div>
        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--terra)', color: 'white', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
          yıl kartımı bul
        </button>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: '0.7rem 0 0', textAlign: 'center' }}>Doğum yılın gerekmez. Bilgilerin hiçbir yere kaydedilmez.</p>
      </form>

      {sonuc && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1.4rem', alignItems: 'flex-start' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sonuc.kart.gorsel} alt={`${sonuc.kart.ad} tarot kartı`} width={150} height={258} style={{ borderRadius: 10, boxShadow: '0 6px 20px rgba(0,0,0,0.15)', margin: '0 auto' }} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>{sonuc.yil} yıl kartın</p>
            <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2rem', fontWeight: 400, margin: '0.3rem 0 0.4rem' }}>{sonuc.kart.no} · {sonuc.kart.ad}</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '0 0 0.8rem' }}>
              {sonuc.ay} (ay) + {sonuc.gun} (gün) + {sonuc.yil} = {sonuc.adimlar.join(' → ')}{sonuc.adimlar.at(-1) === 22 ? ' → 0 (22 numaralı kart yok, Joker sayılır)' : ''}
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 1rem' }}>{sonuc.metin}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button type="button" onClick={paylas} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{kopya ? 'kopyalandı' : 'sonucu paylaş'}</button>
              <Link href={`/tema-karti/${sonuc.kart.slug}#yil-karti`} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: '1px solid var(--border)', color: 'var(--text)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>{sonuc.kart.ad} kartının tüm anlamı →</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
