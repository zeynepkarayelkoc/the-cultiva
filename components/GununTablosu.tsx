'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { TABLOLAR, bugununNumarasi, numaraninTablosu, gorselUrl, sade, sadeEn, enMuze, enYil, enSanatci, type Tablo } from '@/lib/gununTablosu'
import { ceviriSlug } from '@/lib/translations'
import { olay } from '@/lib/olcum'

/*
  Günün Tablosu oyunu. Durum tarayıcıda (localStorage) tutulur; giriş gerekmez.
  Her yanlış tahminde görsel biraz uzaklaşır. 6 hak.
*/

const HAK = 6
const YAKINLIK = [5, 3.6, 2.6, 1.9, 1.35, 1] // tahmin sayısına göre büyütme

/* Metinler. İngilizce sürüm /en/guess-the-painting; tablo ve gün numarası aynı,
   durum (localStorage) iki dilde ortak. */
const METIN = {
  tr: {
    adres: 'https://www.thecultiva.com/gunun-tablosu', oyunAdi: 'Günün Tablosu',
    bildin: 'bildin', olmadi: 'bu seferlik olmadı', hakKaldi: (k: number) => `${k} hak kaldı`,
    altGizli: 'Günün tablosundan bir ayrıntı', ipucuYil: 'İpucu:', ipucuRessam: 'İpucu: ressam',
    yer: 'Tablonun adını yaz (ör. yıldızlı…)', etiket: 'Tahminin', pas: 'bilmiyorum, pas geç (biraz uzaklaşır)',
    tahmindeBildin: (k: number) => `${k}. tahminde bildin`, cevap: 'Cevap', hikaye: 'Tablonun hikâyesini oku →',
    kopyalandi: 'kopyalandı', paylas: 'sonucu paylaş', ist: ['oynanan', 'bilinen %', 'seri', 'en iyi seri'],
    yeni: (s: string) => `Yeni tablo ${s} sonra.`, sa: 'sa', dk: 'dk',
  },
  en: {
    adres: 'https://www.thecultiva.com/en/guess-the-painting', oyunAdi: 'Guess the Painting',
    bildin: 'solved', olmadi: 'not this time', hakKaldi: (k: number) => `${k} guess${k === 1 ? '' : 'es'} left`,
    altGizli: "A detail from today's painting", ipucuYil: 'Hint:', ipucuRessam: 'Hint: the artist is',
    yer: "Type the painting's name (e.g. starry…)", etiket: 'Your guess', pas: 'no idea, skip (zooms out a little)',
    tahmindeBildin: (k: number) => `Solved in ${k}`, cevap: 'The answer', hikaye: 'Read the story behind it →',
    kopyalandi: 'copied', paylas: 'share your result', ist: ['played', 'win %', 'streak', 'best streak'],
    yeni: (s: string) => `Next painting in ${s}.`, sa: 'h', dk: 'min',
  },
} as const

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

function kalanSure(sa: string, dkEk: string) {
  const simdi = new Date()
  const ist = new Date(simdi.toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }))
  const gece = new Date(ist); gece.setHours(24, 0, 0, 0)
  const dk = Math.max(0, Math.round((gece.getTime() - ist.getTime()) / 60000))
  return `${Math.floor(dk / 60)} ${sa} ${dk % 60} ${dkEk}`
}

export default function GununTablosu({ dil = 'tr' }: { dil?: 'tr' | 'en' }) {
  const M = METIN[dil]
  const en = dil === 'en'
  const ad = (t: Tablo) => (en ? t.en : t.tr)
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
    const f = en ? sadeEn : sade
    const q = f(arama)
    if (q.length < 2) return []
    return TABLOLAR.filter(t => !durum.tahminler.includes(t.id) && (f(t.tr).includes(q) || f(t.en).includes(q) || f(t.sanatci).includes(q))).slice(0, 6)
  }, [arama, durum.tahminler, en])

  if (!n || !tablo) return <div style={{ minHeight: 420 }} />

  const yanlis = durum.tahminler.filter(t => t !== tablo.id).length
  const zoom = durum.bitti ? 1 : YAKINLIK[Math.min(yanlis, HAK - 1)]
  const o = odak(tablo)
  // İç bağlantı aynı dilde kalsın: İngilizcede yalnızca yazının İngilizce karşılığı varsa
  const ceviri = tablo.yazi ? ceviriSlug(tablo.yazi) : null
  const yaziSlug = !tablo.yazi ? null : en ? (ceviri?.dil === 'en' ? ceviri.slug : null) : tablo.yazi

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
      olay('daily_painting_complete', { lang: dil, game_no: n, won: kazandi ? 1 : 0, guesses: tahminler.length })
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
    const metin = `${M.oyunAdi} #${n} ${durum.kazandi ? `${durum.tahminler.length}/${HAK}` : `X/${HAK}`}\n${satir}\n${M.adres}`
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
        <span>{durum.bitti ? (durum.kazandi ? M.bildin : M.olmadi) : M.hakKaldi(HAK - durum.tahminler.length)}</span>
      </div>

      {/* Görsel */}
      <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 16, background: '#1c1612', border: '1px solid var(--border)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gorselUrl(tablo)}
          alt={durum.bitti ? `${ad(tablo)}, ${en ? enSanatci(tablo) : tablo.sanatci}` : M.altGizli}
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
            return <li key={id} style={{ textDecoration: 'line-through', marginBottom: 2 }}>{kare(id)} {ad(t)} <span style={{ opacity: 0.7 }}>· {t.sanatci}</span></li>
          })}
        </ul>
      )}

      {!durum.bitti && (
        <>
          {yanlis >= 2 && <p style={{ fontSize: '0.85rem', margin: '0 0 0.4rem' }}>{M.ipucuYil} {en ? enYil(tablo) : tablo.yil}</p>}
          {yanlis >= 4 && <p style={{ fontSize: '0.85rem', margin: '0 0 0.8rem' }}>{M.ipucuRessam} <strong>{en ? enSanatci(tablo) : tablo.sanatci}</strong></p>}
          <div style={{ position: 'relative' }}>
            <input
              value={arama} onChange={e => setArama(e.target.value)}
              placeholder={M.yer}
              aria-label={M.etiket}
              style={{ width: '100%', padding: '0.9rem 1rem', borderRadius: 12, border: '1px solid var(--border)', fontSize: '0.95rem', fontFamily: 'inherit', background: 'white' }}
            />
            {oneriler.length > 0 && (
              <ul style={{ position: 'absolute', zIndex: 5, left: 0, right: 0, top: '100%', listStyle: 'none', margin: '0.3rem 0 0', padding: '0.3rem', background: 'white', border: '1px solid var(--border)', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
                {oneriler.map(t => (
                  <li key={t.id}>
                    <button type="button" onClick={() => tahminEt(t.id)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: '0.6rem 0.7rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.9rem', fontFamily: 'inherit' }}>
                      {ad(t)} <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>· {t.sanatci}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '0.8rem' }}>
            <button type="button" onClick={() => tahminEt('pas')} style={{ background: 'none', border: 'none', color: 'var(--muted)', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'inherit' }}>
              {M.pas}
            </button>
          </div>
        </>
      )}

      {durum.bitti && (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.5rem', marginTop: '0.5rem' }}>
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.3rem' }}>
            {durum.kazandi ? M.tahmindeBildin(durum.tahminler.length) : M.cevap}
          </p>
          <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.7rem', fontWeight: 500, margin: '0 0 0.4rem' }}>{ad(tablo)}</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', margin: '0 0 1rem' }}>{en ? `${enSanatci(tablo)} · ${enYil(tablo)} · ${enMuze(tablo)}` : `${tablo.sanatci} · ${tablo.yil} · ${tablo.muze}`}</p>
          {yaziSlug && (
            <p style={{ margin: '0 0 1rem' }}>
              <Link href={`/yazi/${yaziSlug}`} style={{ color: 'var(--terra)', textDecoration: 'underline', fontSize: '0.9rem' }}>{M.hikaye}</Link>
            </p>
          )}
          <button type="button" onClick={paylas} style={{ width: '100%', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
            {kopyalandi ? M.kopyalandi : M.paylas}
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1.3rem', textAlign: 'center' }}>
            {[[M.ist[0], ist.oynanan], [M.ist[1], ist.oynanan ? Math.round((ist.kazanilan / ist.oynanan) * 100) : 0], [M.ist[2], ist.seri], [M.ist[3], ist.enIyiSeri]].map(([k, v]) => (
              <div key={String(k)}>
                <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem' }}>{v}</div>
                <div style={{ fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>{k}</div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--muted)', margin: '1.2rem 0 0' }}>{M.yeni(kalanSure(M.sa, M.dk))}</p>
        </div>
      )}
    </div>
  )
}
