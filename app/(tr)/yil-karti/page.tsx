import type { Metadata } from 'next'
import Link from 'next/link'
import { KARTLAR } from '@/lib/temaKarti'
import YilKartiHesaplayici from '@/components/YilKartiHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: '2027 Yıl Kartı Hesaplama: Tarotta Yıl Kartım Ne?',
    aciklama: '2027 yıl kartı hesaplama: doğum günün ve ayınla tarottaki yıl kartını bul. Yıl kartı nasıl hesaplanır, 22 kartın yıl anlamı ve 2027\'de seni bekleyen tema.',
    yol: '/yil-karti',
    dilAlternatifleri: { tr: '/yil-karti', en: '/en/tarot-year-card' },
  })
}

const SSS: [string, string][] = [
  ['Yıl kartı nasıl hesaplanır?', 'Doğum ayını, doğum gününü ve içinde bulunduğun yılı tam sayı olarak topla. Sonuç 22\'den büyükse rakamlarını topla, gerekirse tekrar et. Örneğin 15 Mart için 2027: 3 + 15 + 2027 = 2045, 2+0+4+5 = 11, yani Adalet.'],
  ['Yıl kartı için doğum yılı gerekir mi?', 'Hayır. Yıl kartı yalnızca doğum günü, doğum ayı ve bakmak istediğin yıldan hesaplanır. Doğum yılı tema kartı (doğum kartı) hesabında kullanılır.'],
  ['Yıl kartı ne zaman başlar?', 'Kaynaklar ayrışıyor: bazıları yıl kartını 1 Ocak\'tan, bazıları doğum gününden itibaren geçerli sayar. İkisi de yaygın; hangisi sana anlamlı geliyorsa onu kullanabilirsin.'],
  ['Yıl kartı ile tema kartı arasındaki fark nedir?', 'Tema kartı doğum tarihinin tamamından çıkar ve hayat boyu değişmez. Yıl kartı ise her yıl değişir ve o yılın baskın temasını anlatır.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const a: React.CSSProperties = { color: 'var(--terra)' }

export default function YilKartiSayfasi() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Yıl kartı', yol: '/yil-karti' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>tarot</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>2027 Yıl Kartı Hesaplama</h1>
      <p style={p}>Yeni yıl seni hangi temayla karşılayacak? Doğum gününü ve ayını seç, tarottaki 2027 yıl kartını gör. 2026 ve 2028 için de bakabilirsin.</p>

      <YilKartiHesaplayici />

      <h2 style={h2}>Yıl kartı nedir?</h2>
      <p style={p}>Yıl kartı, tarotta o yılın baskın temasını gösteren kart. <Link href="/tema-karti" style={a}>Tema kartı</Link> hayat boyu değişmezken, yıl kartı her yıl yeniden hesaplanır ve 22 Büyük Arkana kartından birine denk gelir. Yöntemi yaygınlaştıran isim, doğum kartı tekniğini de tarot literatürüne kazandıran Amerikalı tarot yazarı Mary K. Greer.</p>

      <h2 style={h2}>Yıl kartı nasıl hesaplanır?</h2>
      <p style={p}>Doğum ayını, doğum gününü ve bakmak istediğin yılı tam sayı olarak topla. 15 Mart doğumlu biri için 2027: 3 + 15 + 2027 = 2045. Sonuç 22&apos;den büyük olduğu için rakamlarını topla: 2 + 0 + 4 + 5 = 11. Yıl kartı <Link href="/tema-karti/11-adalet#yil-karti" style={a}>Adalet</Link>. Toplam tam 22 çıkarsa kart 0 numaralı Joker olur.</p>

      <h2 style={h2}>22 kartın yıl anlamı</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.6rem' }}>
        {KARTLAR.map(k => (
          <Link key={k.slug} href={`/tema-karti/${k.slug}#yil-karti`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--terra)', letterSpacing: '0.1em' }}>YIL KARTI {k.no}</span>
            <strong style={{ display: 'block', fontWeight: 500, marginTop: 2 }}>{k.ad} yılı</strong>
          </Link>
        ))}
      </div>

      <h2 style={h2}>Sık sorulanlar</h2>
      {SSS.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1.1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}

      <h2 style={h2}>Başka neler var?</h2>
      <p style={p}>Hayat boyu kartını bulmak için <Link href="/tema-karti" style={a}>tema kartı hesaplama</Link>, numerolojideki yolunu görmek için <Link href="/yasam-yolu-sayisi" style={a}>yaşam yolu sayısı</Link>, sık gördüğün sayıların anlamı için <Link href="/melek-sayilari" style={a}>melek sayıları</Link>.</p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Yıl kartı yorumları tarotun sembolik geleneğine dayanır ve eğlence amaçlıdır. Kart görselleri: Pamela Colman Smith, Rider-Waite destesi (1909), kamu malı.</p>
    </div>
  )
}
