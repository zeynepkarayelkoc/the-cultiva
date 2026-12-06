import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { signOf, pairSlug } from '@/lib/zodiac'
import { burcBul, ciftCoz, ciftSlug, uyumPuani, uyumEtiketi, ciftMetni, burcSiralamasi, type Burc } from '@/lib/burclar'
import BurcHesaplayici from '@/components/BurcHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

/*
  /burc-uyumu/<a>-<b>: iki burcun uyumu (78 çift; ters sıra kalıcı adrese yönlenir).
  /burc-uyumu/<burç>: bir burcun 12 burçla uyumu.
*/

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ slug: string }> }

function coz(slug: string): { tur: 'cift'; a: Burc; b: Burc } | { tur: 'burc'; a: Burc } | null {
  const tek = burcBul(slug)
  if (tek) return { tur: 'burc', a: tek }
  const c = ciftCoz(slug)
  return c ? { tur: 'cift', a: c[0], b: c[1] } : null
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params
  const r = coz(slug)
  if (!r) return { title: 'Sayfa bulunamadı' }
  if (r.tur === 'burc') {
    return sayfaMetadata({
      baslik: `${r.a.ad} Burcu Uyumu: ${r.a.ad} Hangi Burçlarla Uyumlu?`,
      aciklama: `${r.a.ad} burcu (${r.a.tarih}) aşkta ve arkadaşlıkta hangi burçlarla uyumlu? 12 burçla uyum puanları, en uyumlu ve en zorlu eşleşmeler.`,
      yol: `/burc-uyumu/${r.a.slug}`,
      dilAlternatifleri: { tr: `/burc-uyumu/${r.a.slug}`, en: `/en/zodiac-compatibility/${signOf(r.a).slug}` },
    })
  }
  const { a, b } = r
  const ayni = a.slug === b.slug
  return sayfaMetadata({
    baslik: ayni ? `${a.ad} ve ${a.ad} Uyumu: Aşk ve Arkadaşlık` : `${a.ad} ve ${b.ad} Uyumu: Aşk, Arkadaşlık ve Evlilik`,
    aciklama: `${a.ad} ve ${b.ad} burç uyumu: aşk, arkadaşlık, iletişim ve güven puanları, ilişkinin güçlü yanları, zorlukları ve tavsiyeler.`,
    yol: `/burc-uyumu/${ciftSlug(a, b)}`,
    dilAlternatifleri: { tr: `/burc-uyumu/${ciftSlug(a, b)}`, en: `/en/zodiac-compatibility/${pairSlug(signOf(a), signOf(b))}` },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.3rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const cubuk = (ad: string, n: number) => (
  <div key={ad} style={{ marginBottom: '0.7rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}><span>{ad}</span><strong>%{n}</strong></div>
    <div style={{ height: 8, borderRadius: 8, background: 'var(--cream, #f0e9dc)' }}><div style={{ width: `${n}%`, height: '100%', borderRadius: 8, background: 'var(--terra)' }} /></div>
  </div>
)

export default async function BurcUyumuDetay({ params }: P) {
  const { slug } = await params
  const r = coz(slug)
  if (!r) notFound()

  /* ---------- Tek burç ---------- */
  if (r.tur === 'burc') {
    const a = r.a
    const liste = burcSiralamasi(a)
    return (
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
        <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Burç uyumu', yol: '/burc-uyumu' }, { ad: `${a.ad} burcu uyumu`, yol: `/burc-uyumu/${a.slug}` }])} />
        <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}><Link href="/burc-uyumu" style={{ color: 'var(--terra)' }}>Burç uyumu</Link> / {a.ad}</nav>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, margin: '0 0 1rem' }}>{a.simge} {a.ad} Burcu Uyumu</h1>
        <p style={p}>{a.ad} ({a.tarih}) bir {a.element} burcu; niteliği {a.nitelik}, yöneticisi {a.gezegen}. Genel olarak {a.ozet} biri olarak tanımlanır. {a.askta} İlişkilerde en çok zorlandığı şey ise {a.zaaf}.</p>
        <p style={p}><Link href={`/yazi/${a.slug}-burcu-ozellikleri`} style={{ color: 'var(--terra)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}>{a.ad} burcu özellikleri: kadını, erkeği, aşkta ve iş hayatında →</Link></p>
        <h2 style={h2}>{a.ad} burcunun 12 burçla uyumu</h2>
        <ol style={{ paddingLeft: '1.3rem', margin: 0 }}>
          {liste.map(({ b, p: pu }) => (
            <li key={b.slug} style={{ marginBottom: '0.5rem', fontSize: '0.93rem' }}>
              <Link href={`/burc-uyumu/${ciftSlug(a, b)}`} style={{ color: 'var(--text)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}>{a.ad} ve {b.ad}</Link>
              <span style={{ color: 'var(--muted)' }}> · %{pu.genel} · {uyumEtiketi(pu.genel).toLocaleLowerCase('tr')}</span>
            </li>
          ))}
        </ol>
        <h2 style={h2}>İki burcu karşılaştır</h2>
        <BurcHesaplayici a={a.slug} />
        <p style={{ ...p, fontSize: '0.8rem', marginTop: '1.5rem' }}>Puanlar Batı astrolojisinin geleneksel ilkelerine göre hesaplanıyor ve eğlence amaçlı.</p>
      </div>
    )
  }

  /* ---------- Çift ---------- */
  const { a, b } = r
  const kalici = ciftSlug(a, b)
  if (slug !== kalici) permanentRedirect(`/burc-uyumu/${kalici}`)
  const pu = uyumPuani(a, b)
  const m = ciftMetni(a, b)
  const ayni = a.slug === b.slug

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Burç uyumu', yol: '/burc-uyumu' }, { ad: `${a.ad} ve ${b.ad} uyumu`, yol: `/burc-uyumu/${kalici}` }])} />
      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}>
        <Link href="/burc-uyumu" style={{ color: 'var(--terra)' }}>Burç uyumu</Link> / <Link href={`/burc-uyumu/${a.slug}`} style={{ color: 'var(--terra)' }}>{a.ad}</Link> / {b.ad}
      </nav>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, margin: '0 0 0.6rem' }}>
        {a.simge} {a.ad} ve {b.ad} {b.simge} Uyumu
      </h1>
      <p style={{ ...p, marginBottom: '1.5rem' }}>{a.ad} ({a.element}, {a.tarih}) {ayni ? 've yine bir' : 've'} {b.ad} ({b.element}, {b.tarih}) arasındaki aşk, arkadaşlık ve iletişim uyumu.</p>

      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
          <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '3rem', lineHeight: 1 }}>%{pu.genel}</div>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terra)', marginTop: 6 }}>{uyumEtiketi(pu.genel)}</div>
        </div>
        {cubuk('Aşk', pu.ask)}{cubuk('Arkadaşlık', pu.arkadaslik)}{cubuk('İletişim', pu.iletisim)}{cubuk('Güven', pu.guven)}
      </div>

      <h2 style={h2}>{a.ad} ve {b.ad} ilişkisi</h2>
      <p style={p}>{m.giris}</p>
      <p style={p}>{m.element}</p>
      <p style={p}>{m.nitelik}</p>

      <h2 style={h2}>Aşkta {ayni ? a.ad : `${a.ad} ve ${b.ad}`}</h2>
      {m.askta.map((t, i) => <p key={i} style={p}>{t}</p>)}

      <h2 style={h2}>Güçlü yanlar</h2>
      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>{m.guclu.map(t => <li key={t} style={{ ...p, marginBottom: '0.4rem' }}>{t}</li>)}</ul>
      <h2 style={h2}>Zorluklar</h2>
      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>{m.zor.map(t => <li key={t} style={{ ...p, marginBottom: '0.4rem' }}>{t}</li>)}</ul>
      <h2 style={h2}>Tavsiye</h2>
      <p style={p}>{m.tavsiye}</p>

      <h2 style={h2}>Başka bir çift dene</h2>
      <BurcHesaplayici a={a.slug} b={b.slug} />
      <p style={{ ...p, marginTop: '1.2rem' }}>
        <Link href={`/burc-uyumu/${a.slug}`} style={{ color: 'var(--terra)' }}>{a.ad} burcunun tüm uyumları</Link>
        {!ayni && <> · <Link href={`/burc-uyumu/${b.slug}`} style={{ color: 'var(--terra)' }}>{b.ad} burcunun tüm uyumları</Link></>}
        {' · '}<Link href="/isim-uyumu" style={{ color: 'var(--terra)' }}>isim uyumu</Link>
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Puanlar Batı astrolojisinin geleneksel ilkelerine (element, açı, nitelik) göre hesaplanıyor ve eğlence amaçlı.</p>
    </div>
  )
}
