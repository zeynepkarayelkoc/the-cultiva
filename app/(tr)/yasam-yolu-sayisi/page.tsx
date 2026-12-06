import type { Metadata } from 'next'
import Link from 'next/link'
import { SAYILAR } from '@/lib/yasamYolu'
import YasamYoluHesaplayici from '@/components/YasamYoluHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Yaşam Yolu Sayısı Hesaplama: Numerolojide Sayın Kaç?',
    aciklama: 'Yaşam yolu sayısı hesaplama: doğum tarihini gir, numerolojideki yaşam yolu sayını bul. 1\'den 9\'a ve usta sayılar 11, 22, 33: kişilik, aşk, kariyer ve uyumlu sayılar.',
    yol: '/yasam-yolu-sayisi',
    dilAlternatifleri: { tr: '/yasam-yolu-sayisi', en: '/en/life-path-number' },
  })
}

const SSS: [string, string][] = [
  ['Yaşam yolu sayısı nasıl hesaplanır?', 'Doğum gününü, ayını ve yılını ayrı ayrı tek basamağa indir, sonra bu üç sayıyı topla ve sonucu yine tek basamağa indir. 11, 22 ve 33 usta sayı olduğu için bölünmez. Örneğin 15.03.1989: gün 1+5 = 6, ay 3, yıl 1+9+8+9 = 27, 2+7 = 9. 6 + 3 + 9 = 18, 1+8 = 9.'],
  ['Usta sayılar nedir?', '11, 22 ve 33 numerolojide usta sayı kabul edilir ve tek basamağa indirilmez. Bu sayılar, temel sayının (2, 4 ve 6) daha yoğun ve daha zorlu bir hâli olarak yorumlanır.'],
  ['Farklı sitelerde neden farklı sonuç çıkıyor?', 'Bazı siteler doğum tarihindeki bütün rakamları tek seferde toplar. Çoğu zaman aynı sonuca varılır, ama usta sayılar bu yöntemde kaybolabilir. Bu sayfa gün, ay ve yılı ayrı indirgeyen, usta sayıları koruyan yaygın yöntemi kullanıyor.'],
  ['Yaşam yolu sayısı ile tema kartı aynı şey mi?', 'Değil, ama akrabalar. İkisi de doğum tarihinin rakamlarından çıkar; yaşam yolu sayısı numerolojide 1-9 ve usta sayılara, tema kartı ise tarotta 22 Büyük Arkana kartına indirgenir.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const a: React.CSSProperties = { color: 'var(--terra)' }

export default function YasamYoluSayfasi() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Yaşam yolu sayısı', yol: '/yasam-yolu-sayisi' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>numeroloji</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Yaşam Yolu Sayısı Hesaplama</h1>
      <p style={p}>Numerolojinin en temel sayısı: doğum tarihinden çıkan ve hayat boyu taşıdığın yolu anlattığı söylenen yaşam yolu sayısı. Doğum tarihini gir, sayını ve ne anlama geldiğini gör.</p>

      <YasamYoluHesaplayici />

      <h2 style={h2}>Yaşam yolu sayısı nedir?</h2>
      <p style={p}>Numeroloji, sayılara sembolik anlamlar yükleyen eski bir gelenek. Bugünkü hâliyle Batı numerolojisinde en önemli sayı yaşam yolu sayısı kabul edilir: doğum tarihinin rakamlarından hesaplanır ve kişinin karakterini, eğilimlerini ve hayattaki ana temasını anlattığı söylenir. Sonuç 1 ile 9 arasında bir sayı ya da 11, 22, 33 gibi bir usta sayıdır.</p>

      <h2 style={h2}>Yaşam yolu sayısı nasıl hesaplanır?</h2>
      <p style={p}>Gün, ay ve yılı ayrı ayrı tek basamağa indir, sonra topla. 15 Mart 1989 için: gün 1 + 5 = 6, ay 3, yıl 1 + 9 + 8 + 9 = 27 ve 2 + 7 = 9. Sonra 6 + 3 + 9 = 18, 1 + 8 = 9. Yaşam yolu sayısı <Link href="/yasam-yolu-sayisi/9" style={a}>9</Link>. Ara adımlarda ya da sonuçta 11, 22 veya 33 çıkarsa bu sayılar bölünmez.</p>

      <h2 style={h2}>Yaşam yolu sayılarının anlamları</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.6rem' }}>
        {SAYILAR.map(s => (
          <Link key={s.slug} href={`/yasam-yolu-sayisi/${s.slug}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.6rem', color: 'var(--terra)' }}>{s.no}</span>
            <strong style={{ display: 'block', fontWeight: 500, marginTop: 2, fontSize: '0.88rem' }}>{s.ad.replace(/^Usta Sayı \d+: /, '')}</strong>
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
      <p style={p}>Tarottaki kartın için <Link href="/tema-karti" style={a}>tema kartı</Link>, yeni yılın teması için <Link href="/yil-karti" style={a}>2027 yıl kartı</Link>, sık gördüğün tekrar eden sayılar için <Link href="/melek-sayilari" style={a}>melek sayıları</Link>.</p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Numeroloji bilimsel bir yöntem değildir; yorumlar sembolik ve eğlence amaçlıdır.</p>
    </div>
  )
}
