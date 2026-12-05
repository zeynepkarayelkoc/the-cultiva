'use client'
import { useState } from 'react'
import Link from 'next/link'
import { temaHesapla } from '@/lib/temaKarti'
import { olay } from '@/lib/olcum'

/*
  Tema kartı hesaplayıcı: kişisel (tek doğum tarihi) ya da ilişki (iki doğum tarihi).
  Tarihler hiçbir yere gönderilmez, hesap tarayıcıda yapılır.
*/

type Sonuc = ReturnType<typeof temaHesapla> & { tur: 'kisisel' | 'iliski'; tarihler: string[] }

const tr = (iso: string) => iso.split('-').reverse().join('.')

export default function TemaKartiHesaplayici({ baslangic = 'kisisel' }: { baslangic?: 'kisisel' | 'iliski' }) {
  const [tur, setTur] = useState<'kisisel' | 'iliski'>(baslangic)
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [sonuc, setSonuc] = useState<Sonuc | null>(null)
  const [kopya, setKopya] = useState(false)

  const hesapla = (e: React.FormEvent) => {
    e.preventDefault()
    if (!a || (tur === 'iliski' && !b)) return
    const tarihler = tur === 'iliski' ? [a, b] : [a]
    const s = temaHesapla(...tarihler)
    setSonuc({ ...s, tur, tarihler })
    olay('tema_karti', { tur, kart: s.kart.no })
  }

  const paylas = async () => {
    if (!sonuc) return
    const metin = sonuc.tur === 'iliski'
      ? `İlişkimizin tema kartı ${sonuc.kart.no} ${sonuc.kart.ad} çıktı! Sizinki ne? https://www.thecultiva.com/tema-karti`
      : `Tema kartım ${sonuc.kart.no} ${sonuc.kart.ad} çıktı! Seninki ne? https://www.thecultiva.com/tema-karti`
    try {
      if (navigator.share) { await navigator.share({ text: metin }); return }
      await navigator.clipboard.writeText(metin); setKopya(true); setTimeout(() => setKopya(false), 2500)
    } catch { /* iptal */ }
  }

  const sekme = (t: 'kisisel' | 'iliski', yazi: string) => (
    <button type="button" onClick={() => { setTur(t); setSonuc(null) }} style={{ flex: 1, padding: '0.7rem', borderRadius: 50, border: '1px solid var(--border)', background: tur === t ? 'var(--text)' : 'white', color: tur === t ? 'var(--bg)' : 'var(--text)', fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>{yazi}</button>
  )
  const inp: React.CSSProperties = { flex: 1, minWidth: 150, padding: '0.8rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  const etiket: React.CSSProperties = { flex: 1, minWidth: 150, display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.75rem', color: 'var(--muted)' }

  return (
    <div>
      <form onSubmit={hesapla} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          {sekme('kisisel', 'Kişisel tema kartı')}
          {sekme('iliski', 'İlişki tema kartı')}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
          <label style={etiket}>{tur === 'iliski' ? 'Senin doğum tarihin' : 'Doğum tarihin'}
            <input type="date" required value={a} onChange={e => setA(e.target.value)} min="1900-01-01" max="2030-12-31" style={inp} />
          </label>
          {tur === 'iliski' && (
            <label style={etiket}>Onun doğum tarihi
              <input type="date" required value={b} onChange={e => setB(e.target.value)} min="1900-01-01" max="2030-12-31" style={inp} />
            </label>
          )}
        </div>
        <button type="submit" style={{ width: '100%', marginTop: '1rem', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--terra)', color: 'white', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
          tema kartını bul
        </button>
        <p style={{ fontSize: '0.72rem', color: 'var(--muted)', margin: '0.7rem 0 0', textAlign: 'center' }}>Tarihler hiçbir yere kaydedilmez, hesap tarayıcında yapılır.</p>
      </form>

      {sonuc && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1.4rem', alignItems: 'flex-start' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sonuc.kart.gorsel} alt={`${sonuc.kart.ad} tarot kartı`} width={150} height={258} style={{ borderRadius: 10, boxShadow: '0 6px 20px rgba(0,0,0,0.15)', margin: '0 auto' }} />
          <div style={{ flex: 1, minWidth: 220 }}>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', margin: 0 }}>{sonuc.tur === 'iliski' ? 'ilişkinizin tema kartı' : 'tema kartın'}</p>
            <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2rem', fontWeight: 400, margin: '0.3rem 0 0.4rem' }}>{sonuc.kart.no} · {sonuc.kart.ad}</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)', margin: '0 0 0.8rem' }}>
              {sonuc.tarihler.map(tr).join(' + ')} → rakamların toplamı {sonuc.adimlar.join(' → ')}{sonuc.toplam === 22 || sonuc.adimlar.at(-1) === 22 ? ' → 0 (22 numaralı kart yok, Joker sayılır)' : ''}
            </p>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 0.8rem' }}>{sonuc.tur === 'iliski' ? sonuc.kart.iliski : sonuc.kart.kisisel}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '0 0 1rem' }}>Anahtar kelimeler: {sonuc.kart.anahtar.join(', ')}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <button type="button" onClick={paylas} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>{kopya ? 'kopyalandı' : 'sonucu paylaş'}</button>
              <Link href={`/tema-karti/${sonuc.kart.slug}`} style={{ padding: '0.7rem 1.3rem', borderRadius: 50, border: '1px solid var(--border)', color: 'var(--text)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>{sonuc.kart.ad} kartının anlamı →</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
