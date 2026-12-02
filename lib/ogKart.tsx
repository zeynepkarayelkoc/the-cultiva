import { ImageResponse } from 'next/og'

/*
  Paylaşım kartları (1200x630 PNG). WhatsApp, X, Facebook, iMessage önizlemeleri
  ve Google Discover bu görseli kullanıyor.

  Yazı tipleri Google Fonts'tan çalışma anında alınıyor (Satori yalnızca ttf/otf/woff
  okuyor; Google'a tarayıcı kimliği göndermeyince TTF veriyor). text= parametresiyle
  yalnızca gereken harfler iniyor, Türkçe karakterler dahil.
*/

const onbellek = new Map<string, ArrayBuffer>()

async function yaziTipi(aile: string, kalinlik: number, metin: string, italik = false): Promise<ArrayBuffer | null> {
  const anahtar = `${aile}-${kalinlik}-${italik}-${metin}`
  if (onbellek.has(anahtar)) return onbellek.get(anahtar)!
  try {
    const eksen = italik ? `ital,wght@1,${kalinlik}` : `wght@${kalinlik}`
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(aile)}:${eksen}&text=${encodeURIComponent(metin)}`)).text()
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
    if (!url) return null
    const veri = await (await fetch(url)).arrayBuffer()
    onbellek.set(anahtar, veri)
    return veri
  } catch {
    return null
  }
}

export type KartVerisi = {
  ust: string          // küçük üst satır: test adı
  baslik: string       // büyük satır: sonuç ya da test adı
  alt: string          // alt çağrı: "Sen hangisisin?"
  renk?: string | null // vurgu rengi (sonucun rengi)
}

export async function kartResmi(k: KartVerisi) {
  const renk = k.renk || '#8b2635'
  const tumMetin = `The Cultiva thecultiva.com ${k.ust} ${k.baslik} ${k.alt}`
  const [serif, serifItalik, sans] = await Promise.all([
    yaziTipi('Playfair Display', 500, tumMetin),
    yaziTipi('Playfair Display', 500, 'The Cultiva', true),
    yaziTipi('Inter', 500, tumMetin),
  ])
  const fonts = [
    serif && { name: 'Playfair', data: serif, weight: 500 as const, style: 'normal' as const },
    serifItalik && { name: 'PlayfairItalik', data: serifItalik, weight: 500 as const, style: 'normal' as const },
    sans && { name: 'Inter', data: sans, weight: 500 as const, style: 'normal' as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 500; style: 'normal' }[]

  const baslikBoyu = k.baslik.length > 40 ? 64 : k.baslik.length > 24 ? 80 : 96

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f5efe6', padding: 48 }}>
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          background: '#ffffff', borderRadius: 28, border: '2px solid #e4ddd1',
          borderLeft: `18px solid ${renk}`, padding: '48px 56px',
        }}>
          <div style={{ display: 'flex', fontFamily: 'Inter', fontSize: 30, color: '#7d7264', letterSpacing: 1 }}>
            {k.ust}
          </div>
          <div style={{ display: 'flex', fontFamily: 'Playfair', fontSize: baslikBoyu, color: '#2a1f18', lineHeight: 1.1 }}>
            {k.baslik}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', fontFamily: 'Inter', fontSize: 30, color: renk }}>{k.alt}</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ display: 'flex', fontFamily: 'PlayfairItalik', fontSize: 40, color: '#8b2635' }}>The Cultiva</div>
              <div style={{ display: 'flex', fontFamily: 'Inter', fontSize: 22, color: '#a39a8f' }}>thecultiva.com</div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200, height: 630, fonts,
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400' },
    },
  )
}
