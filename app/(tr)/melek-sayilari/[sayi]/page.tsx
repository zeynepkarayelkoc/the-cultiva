import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MELEK_SAYILARI, melekBul } from '@/lib/melekSayilari'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export function generateStaticParams() {
  return MELEK_SAYILARI.map(m => ({ sayi: m.sayi }))
}

type P = { params: Promise<{ sayi: string }> }

const saat = (s: string) => s.length === 4 ? `${s.slice(0, 2)}:${s.slice(2)}` : null

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = melekBul((await params).sayi)
  if (!m) return { title: 'Sayfa bulunamadı' }
  const s = saat(m.sayi)
  return sayfaMetadata({
    baslik: `${m.sayi} Melek Sayısı Anlamı: ${m.sayi}${s ? ` ve ${s}` : ''} Görmek Ne Demek?`,
    aciklama: `${m.sayi} ne demek? ${m.sayi} melek sayısının anlamı${s ? `, saatte ${s} görmek` : ''}, aşkta ve işte ne anlama geldiği. ${m.baslik}.`,
    yol: `/melek-sayilari/${m.sayi}`,
    dilAlternatifleri: { tr: `/melek-sayilari/${m.sayi}`, en: `/en/angel-numbers/${m.sayi}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.2rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default async function MelekSayisiDetay({ params }: P) {
  const m = melekBul((await params).sayi)
  if (!m) notFound()
  const s = saat(m.sayi)
  const i = MELEK_SAYILARI.indexOf(m)
  const onceki = MELEK_SAYILARI[(i + MELEK_SAYILARI.length - 1) % MELEK_SAYILARI.length], sonraki = MELEK_SAYILARI[(i + 1) % MELEK_SAYILARI.length]
  const sss: [string, string][] = [
    [`${m.sayi} ne demek?`, m.genel],
    [`${m.sayi} aşkta ne anlama gelir?`, m.ask],
    ...(s ? [[`Saatte ${s} görmek ne demek?`, `Saatte ${s} görmek, ${m.sayi} melek sayısıyla aynı şekilde yorumlanır: ${m.baslik.toLocaleLowerCase('tr')}. ${m.mesaj}`] as [string, string]] : []),
  ]

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Melek sayıları', yol: '/melek-sayilari' }, { ad: m.sayi, yol: `/melek-sayilari/${m.sayi}` }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: sss.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/melek-sayilari" style={{ color: 'var(--terra)' }}>Melek sayıları</Link> / {m.sayi}</nav>
      <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '4.5rem', lineHeight: 1, color: 'var(--terra)' }}>{m.sayi}</div>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.7rem, 5vw, 2.4rem)', fontWeight: 400, margin: '0.5rem 0 0.6rem' }}>{m.sayi} Melek Sayısı: {m.baslik}</h1>
      <p style={p}>Anahtar kelimeler: {m.anahtar.join(', ')}</p>

      <h2 style={h2}>{m.sayi} ne demek?</h2>
      <p style={p}>{m.genel}</p>
      {s && <><h2 style={h2}>Saatte {s} görmek</h2><p style={p}>Saate baktığında {s}&apos;i görmek, {m.sayi} melek sayısıyla aynı anlamda yorumlanır. Sık sık bu saate denk geliyorsan, o an aklından geçen düşünceye dikkat etmen öğütlenir.</p></>}
      <h2 style={h2}>{m.sayi} aşkta ne anlama gelir?</h2>
      <p style={p}>{m.ask}</p>
      <h2 style={h2}>İşte ve parada {m.sayi}</h2>
      <p style={p}>{m.is}</p>
      <h2 style={h2}>Mesaj</h2>
      <p style={{ ...p, fontStyle: 'italic' }}>&ldquo;{m.mesaj}&rdquo;</p>

      <h2 style={h2}>Sık sorulanlar</h2>
      {sss.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}

      <h2 style={h2}>Diğer melek sayıları</h2>
      <p style={{ ...p, display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1rem' }}>
        {MELEK_SAYILARI.filter(x => x !== m).map(x => <Link key={x.sayi} href={`/melek-sayilari/${x.sayi}`} style={{ color: 'var(--terra)' }}>{x.sayi}</Link>)}
      </p>
      <p style={{ ...p, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Link href={`/melek-sayilari/${onceki.sayi}`} style={{ color: 'var(--terra)' }}>← {onceki.sayi}</Link>
        <Link href="/yasam-yolu-sayisi" style={{ color: 'var(--terra)' }}>Yaşam yolu sayını hesapla</Link>
        <Link href={`/melek-sayilari/${sonraki.sayi}`} style={{ color: 'var(--terra)' }}>{sonraki.sayi} →</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Melek sayılarının bilimsel bir dayanağı yoktur; yorumlar sembolik ve eğlence amaçlıdır.</p>
    </div>
  )
}
