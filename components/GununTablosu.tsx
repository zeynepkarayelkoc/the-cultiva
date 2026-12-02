'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { TABLOLAR, bugununNumarasi, numaraninTablosu, gorselUrl, sade, type Tablo } from '@/lib/gununTablosu'
import { olay } from '@/lib/olcum'

/*
  Günün Tablosu oyunu. Durum tarayıcıda (localStorage) tutulur; giriş gerekmez.
  Her yanlış tahminde görsel biraz uzaklaşır. 6 hak.
*/

const HAK = 6
const YAKINLIK = [5, 3.6, 2.6, 1.9, 1.35, 1] // tahmin sayısına göre büyütme
const ADRES = 'https://www.thecultiva.com/gunun-tablosu'

type GunDurumu = { tahminler: string[]; bitti: boolean; kazandi: boolean }
type Istatistik = { oynanan: number; kazanilan: number; seri: number; enIyiSeri: number; sonGun: number; dagilim: number[] }

const bosIstatistik: Istatistik = { oynanan: 0, kazanilan: 0, seri: 0, enIyiSeri: 0, sonGun: 0, dagilim: [0, 0, 0, 0, 0, 0] }

function oku<T>(anahtar: string, yedek: T): T {
  try { const v = localStorage.getItem(anahtar); return v ? (JSON.parse(v) as T) : yedek } catch { return yedek }
}
function yaz(anahtar: string, deger: unknown) {
  try { localStorage.setItem(anahtar, JSON.stringify(deger)) } catch { /* gizli sekme vb. */ }
}

function odak(t: Tablo) {
  let h = 0
  for (const c of t.id) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return { x: 30 + (h % 40), y: 25 + ((h >> 5) % 40) }
}

function kalanSure() {
  const simdi = new Date()
  const ist = new Date(simdi.toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }))
  const gece = new Date(ist); gece.setHours(24, 0, 0, 0)
  const dk = Math.max(0, Math.round((gece.getTime() - ist.getTime()) / 60000))
  return `${Math.floor(dk / 60)} sa ${dk % 60} dk`
}

export default function GununTablosu() {
  const [n, setN] = useState<number | null>(null)
  const [durum, setDurum] = useState<GunDurumu>({ tahminler: [], bitti: false, kazandi: false })
  const [ist, setIst] = useState<Istatistik>(bosIstatistik)
  const [arama, setArama] = useState('')
  const [kopyalandi, setKopyalandi] = useState(false)

  useEffect(() => {
    const no = bugununNumarasi()
    setN(no)
    setDurum(oku<GunDurumu>(`gt-${no}`, { tahminler: [], bitti: false, kazandi: false }))
    setIst(oku<Istatistik>('gt-istatistik', bosIstatistik))
  }, [])

  const tablo = n ? numaraninTablosu(n) : null
  const oneriler = useMemo(() => {
    const q = sade(arama)
    if (q.length < 2) return []
    return TABLOLAR.filter(t => !durum.tahminler.includes(t.id) && (sade(t.tr).includes(q) || sade(t.en).includes(q) || sade(t.sanatci).includes(q))).slice(0, 6)
  }, [arama, durum.tahminler])

  if (!n || !tablo) return <div style={{ minHeight: 420 }} />

  const yanlis = durum.tahminler.filter(t => t !== tablo.id).length
  const zoom = durum.bitti ? 1 : YAKINLIK[Math.min(yanlis, HAK - 1)]
  const o = odak(tablo)

  const tahminEt = (id: string) => {
    if (durum.bitti) return
    const tahminler = [...durum.tahminler, id]
    const kazandi = id === tablo.id
    const bitti = kazandi || tahminler.length >= HAK
    const yeni = { tahminler, bitti, kazandi }
    setDurum(yeni); yaz(`gt-${n}`, yeni); setArama('')
    if (bitti) {
      const s = { ...ist, dagilim: [...ist.dagilim] }
      s.oynanan++
      if (kazandi) {
        s.kazanilan++
        s.dagilim[tahminler.length - 1]++
        s.seri = s.sonGun === n - 1 ? s.seri + 1 : 1
        s.enIyiSeri = Math.max(s.enIyiSeri, s.seri)
      } else s.seri = 0
      s.sonGun = n
      setIst(s); yaz('gt-istatistik', s)
      olay('daily_painting_complete', { game_no: n, won: kazandi ? 1 : 0, guesses: tahminler.length })
    }
  }

  const kare = (id: string) => {
    if (id === tablo.id) return '🟩'
    if (id === 'pas') return '⬛'
    const t = TABLOLAR.find(x => x.id === id)
    return t && t.sanatci === tablo.sanatci ? '🟨' : '🟥'
  }

  const paylas = async () => {
    const satir = durum.tahminler.map(kare).join('')
    const metin = `Günün Tablosu #${n} ${durum.kazandi ? `${durum.tahminler.length}/${HAK}` : `X/${HAK}`}\n${satir}\n${ADRES}`
    olay('share', { method: 'daily_painting', item_id: String(n) })
    try {
      if (navigator.share) { await navigator.share({ text: metin }); return }
      await navigator.clipboard.writeText(metin)
      setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2500)
    } catch { /* iptal */ }
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.6rem' }}>
        <span>#{n}</span>
        <span>{durum.bitti ? (durum.kazandi ? 'bildin' : 'bu seferlik olmadı') : `${HAK - durum.tahminler.length} hak kaldı`}</span>
      </div>

      {/* Görsel */}
      <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 16, background: '#1c1612', border: '1px solid var(--border)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gorselUrl(tablo)}
          alt={durum.bitti ? `${tablo.tr}, ${tablo.sanatci}` : 'Günün tablosundan bir ayrıntı'}
          style={{
            width: '100%', height: '100%', objectFit: durum.bitti ? 'contain' : 'cover',
            transform: `scale(${zoom})`, transformOrigin: `${o.x}% ${o.y}%`, transition: 'transform 0.6s ease',
          }}
        />
      </div>

      {/* Tahminler */}
      <div style={{ display: 'flex', gap: '0.35rem', margin: '0.9rem 0', justifyContent: 'center', fontSize: '1.3rem' }}>
        {Array.from({ length: HAK }).map((_, i) => <span key={i}>{durum.tahminler[i] ? kare(durum.tahminler[i]) : '⬜'}</span>)}
      </div>
      {durum.tahminler.filter(t => t !== tablo.id && t !== 'pas').length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
          {durum.tahminler.filter(t => t !== 'pas' && t !== tablo.id).map(id => {
            const t = TABLOLAR.find(x => x.id === id)!
            return <li key={id} style={{ textDecoration: 'line-through', marginBottom: 2 }}>{kare(id)} {t.tr} <span style={{ opacity: 0.7 }}>· {t.sanatci}</span></li>
          })}
        </ul>
      )}

      {!durum.bitti && (
        <>
          {yanlis >= 2 && <p style={{ fontSize: '0.85rem', margin: '0 0 0.4rem' }}>İpucu: {tablo.yil}</p>}
          {yanlis >= 4 && <p style={{ fontSize: '0.85rem', margin: '0 0 0.8rem' }}>İpucu: ressam <strong>{tablo.sanatci}</strong></p>}
          <div style={{ position: 'relative' }}>
            <input
              value={arama} onChange={e => setArama(e.target.value)}
              placeholder="Tablonun adını yaz (ör. yıldızlı…)"
              aria-label="Tahminin"
              style={{ width: '100%', padding: '0.9rem 1rem', borderRadius: 12, border: '1px solid var(--border)', fontSize: '0.95rem', fontFamily: 'inherit', background: 'white' }}
            />
            {oneriler.length > 0 && (
              <ul style={{ position: 'absolute', zIndex: 5, left: 0, right: 0, top: '100%', listStyle: 'none', margin: '0.3rem 0 0', padding: '0.3rem', background: 'white', border: '1px solid var(--border)', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
                {oneriler.map(t => (
                  <li key={t.id}>
                    <button type="button" onClick={() => tahminEt(t.id)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: '0.6rem 0.7rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.9rem', fontFamily: 'inherit' }}>
                      {t.tr} <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>· {t.sanatci}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '0.8rem' }}>
            <button type="button" onClick={() => tahminEt('pas')} style={{ background: 'none', border: 'none', color: 'var(--muted)', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'inherit' }}>
              bilmiyorum, pas geç (biraz uzaklaşır)
            </button>
          </div>
        </>
      )}

      {durum.bitti && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.5rem', marginTop: '0.5rem' }}>
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.3rem' }}>
            {durum.kazandi ? `${durum.tahminler.length}. tahminde bildin` : 'Cevap'}
          </p>
          <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.7rem', fontWeight: 500, margin: '0 0 0.4rem' }}>{tablo.tr}</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', margin: '0 0 1rem' }}>{tablo.sanatci} · {tablo.yil} · {tablo.muze}</p>
          {tablo.yazi && (
            <p style={{ margin: '0 0 1rem' }}>
              <Link href={`/yazi/${tablo.yazi}`} style={{ color: 'var(--terra)', textDecoration: 'underline', fontSize: '0.9rem' }}>Tablonun hikâyesini oku →</Link>
            </p>
          )}
          <button type="button" onClick={paylas} style={{ width: '100%', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
            {kopyalandi ? 'kopyalandı' : 'sonucu paylaş'}
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1.3rem', textAlign: 'center' }}>
            {[['oynanan', ist.oynanan], ['bilinen %', ist.oynanan ? Math.round((ist.kazanilan / ist.oynanan) * 100) : 0], ['seri', ist.seri], ['en iyi seri', ist.enIyiSeri]].map(([k, v]) => (
              <div key={String(k)}>
                <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem' }}>{v}</div>
                <div style={{ fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>{k}</div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--muted)', margin: '1.2rem 0 0' }}>Yeni tablo {kalanSure()} sonra.</p>
        </div>
      )}
    </div>
  )
}
