'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { yolDili } from '@/lib/translations'

/*
  Reklam engelleyici kullanan okura nazik bir rica. İçeriği kilitlemiyor
  (duvar koymak hem okuru kaçırır hem Google'ın sayfayı görmesini zorlaştırır),
  yalnızca kapatılabilir küçük bir kart gösteriyor; kapatılınca 7 gün görünmüyor.

  AKTIF: AdSense siteyi onaylayıp reklamlar gerçekten çıkmaya başlayınca true yap.
  Onaydan önce engelleyiciyi kapatmasını istemenin anlamı yok, okur boşuna rahatsız olur.

  Tespit: AdSense betiği yüklenemediyse (engelleyiciler bu isteği keser) ya da
  reklam sınıflı bir yem öğe gizlendiyse engelleyici var sayılır.
*/
const AKTIF = false
const ANAHTAR = 'reklam-notu-kapatildi'
const GOSTERME = ['/gunun-tablosu', '/en/guess-the-painting', '/admin', '/giris', '/panel', '/sifre-yenile']

async function engelVarMi(): Promise<boolean> {
  // 1) Yem öğe: engelleyiciler "adsbox" gibi sınıfları gizler
  const yem = document.createElement('div')
  yem.className = 'adsbox ad-banner textads banner-ads'
  yem.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;'
  document.body.appendChild(yem)
  await new Promise(r => setTimeout(r, 100))
  const gizli = yem.offsetHeight === 0 || getComputedStyle(yem).display === 'none'
  yem.remove()
  if (gizli) return true
  // 2) AdSense betiği yüklendi mi? Yüklenince window.adsbygoogle.loaded true olur
  const w = window as unknown as { adsbygoogle?: { loaded?: boolean } }
  return !w.adsbygoogle?.loaded
}

export default function ReklamEngeliNotu() {
  const yol = usePathname() ?? '/'
  const [goster, setGoster] = useState(false)
  const en = yolDili(yol) === 'en'

  useEffect(() => {
    if (!AKTIF || GOSTERME.some(g => yol.startsWith(g))) return
    try {
      const k = Number(localStorage.getItem(ANAHTAR) || 0)
      if (Date.now() - k < 7 * 86400000) return
    } catch { return }
    // Betiğe yüklenmesi için zaman tanı
    const t = setTimeout(async () => { if (await engelVarMi()) setGoster(true) }, 4000)
    return () => clearTimeout(t)
  }, [yol])

  if (!goster) return null
  const kapat = () => { try { localStorage.setItem(ANAHTAR, String(Date.now())) } catch { /* */ } setGoster(false) }

  return (
    <div role="dialog" aria-live="polite" style={{
      position: 'fixed', left: 16, bottom: 16, zIndex: 200, maxWidth: 340,
      background: 'white', border: '1px solid var(--border)', borderRadius: 14,
      boxShadow: '0 10px 30px rgba(0,0,0,0.12)', padding: '1rem 1.1rem', fontSize: '0.85rem', lineHeight: 1.6,
    }}>
      <p style={{ margin: '0 0 0.6rem', color: 'var(--text)' }}>
        {en
          ? 'The Cultiva is free and independent, and a few quiet ads keep it that way. If you like what you read, please consider pausing your ad blocker for thecultiva.com.'
          : 'The Cultiva ücretsiz ve bağımsız; bunu birkaç sade reklam sayesinde sürdürebiliyoruz. Beğeniyorsan reklam engelleyicini thecultiva.com için kapatmayı düşünür müsün?'}
      </p>
      <button type="button" onClick={kapat} style={{
        background: 'var(--text)', color: 'var(--bg)', border: 'none', borderRadius: 50,
        padding: '0.5rem 1rem', fontSize: '0.75rem', letterSpacing: '0.08em', cursor: 'pointer', fontFamily: 'inherit',
      }}>
        {en ? 'OK' : 'tamam'}
      </button>
    </div>
  )
}
