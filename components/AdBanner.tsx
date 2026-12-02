'use client'

import { useEffect, useRef } from 'react'

// AdSense yayıncı kimliği ve reklam birimleri (AdSense → Ads → By ad unit).
const PUBLISHER_ID = 'ca-pub-8048861879926764'

export const REKLAM_SLOT = {
  testSonucu: '8141983276',   // TC Test Sonucu: test bitince sonucun altında
  testSayfasi: '6828901606',  // TC Test Sayfasi: test sayfasında sorular ile SSS arası
  yaziIci: '3955326258',      // TC Yazi Ici: yazının 2. paragrafından sonra
  yaziSonu: '1120620212',     // TC Yazi Sonu: yazının sonunda
  listeArasi: '2642244588',   // TC Liste Arasi: liste sayfalarında 8 kartta bir
} as const

type AdFormat = 'auto' | 'fluid' | 'rectangle' | 'vertical' | 'horizontal'

interface AdBannerProps {
  slot: string
  format?: AdFormat
  className?: string
  style?: React.CSSProperties
  label?: boolean
  dil?: 'tr' | 'en'
  minHeight?: number   // yer ayırarak sayfa kaymasını (CLS) azaltır
}

declare global {
  interface Window {
    adsbygoogle: { [key: string]: unknown }[]
  }
}

/** Kart ızgaralarında her 8 karttan sonra tam satır reklam. Son kartın
 *  ardından koymuyor (sayfalama düğmelerine yapışmasın). */
export function ListeReklami({ sira, toplam, dil = 'tr' }: { sira: number; toplam: number; dil?: 'tr' | 'en' }) {
  if ((sira + 1) % 8 !== 0 || sira >= toplam - 1) return null
  return (
    <div style={{ gridColumn: '1 / -1' }}>
      <AdBanner slot={REKLAM_SLOT.listeArasi} dil={dil} minHeight={120}style={{ margin: '0.5rem auto' }} />
    </div>
  )
}

export default function AdBanner({
  slot,
  format = 'auto',
  className,
  style,
  label = true,
  dil = 'tr',
  minHeight = 280,
}: AdBannerProps) {
  const insRef = useRef<HTMLModElement>(null)

  useEffect(() => {
    const ins = insRef.current
    // Aynı <ins> iki kez doldurulmasın (React strict mode, istemci geçişleri)
    if (!ins || ins.getAttribute('data-adsbygoogle-status')) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // AdSense betiği henüz yüklenmemiş ya da engellenmiş
    }
  }, [])

  return (
    <div
      className={`reklam-alani ${className ?? ''}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.25rem',
        margin: '2rem auto',
        width: '100%',
        ...style,
      }}
    >
      {label && (
        <span style={{
          fontSize: '0.55rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(42,31,24,0.35)',
        }}>
          {dil === 'en' ? 'advertisement' : 'reklam'}
        </span>
      )}
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
