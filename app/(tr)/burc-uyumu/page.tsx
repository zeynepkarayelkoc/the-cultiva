import type { Metadata } from 'next'
import Link from 'next/link'
import { BURCLAR, TUM_CIFTLER, uyumPuani, ciftSlug } from '@/lib/burclar'
import BurcHesaplayici from '@/components/BurcHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Burç Uyumu Hesaplama: Hangi Burçlar Uyumlu?',
    aciklama: 'Burç uyumu hesaplama: iki burcu seç, aşk, arkadaşlık, iletişim ve güven uyumunu gör. Koç, Boğa, İkizler, Yengeç, Aslan, Başak, Terazi, Akrep, Yay, Oğlak, Kova ve Balık için 78 burç çifti.',
    yol: '/burc-uyumu',
    dilAlternatifleri: { tr: '/burc-uyumu', en: '/en/zodiac-compatibility' },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default function BurcUyumuSayfasi() {
  const enUyumlu = [...TUM_CIFTLER].filter(([a, b]) => a !== b)
    .map(([a, b]) => ({ a, b, g: uyumPuani(a, b).genel })).sort((x, y) => y.g - x.g).slice(0, 10)

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Burç uyumu', yol: '/burc-uyumu' }])} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>astroloji</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Burç Uyumu Hesaplama</h1>
      <p style={p}>İki burcu seç; aşk, arkadaşlık, iletişim ve güven uyumunu, ilişkinin güçlü yanlarını ve zorluklarını gör. Hesaplama, Batı astrolojisinin burçlar arasındaki açılara, elementlere ve niteliklere dayanan geleneksel ilkelerine göre yapılıyor.</p>

      <BurcHesaplayici />

      <h2 style={h2}>Burcuna göre uyum</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.6rem' }}>
        {BURCLAR.map(b => (
          <Link key={b.slug} href={`/burc-uyumu/${b.slug}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontSize: '1.3rem', marginRight: 6 }}>{b.simge}</span>
            <strong style={{ fontWeight: 500 }}>{b.ad}</strong>
            <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--muted)', marginTop: 2 }}>{b.tarih}</span>
          </Link>
        ))}
      </div>

      <h2 style={h2}>En uyumlu burç çiftleri</h2>
      <ol style={{ paddingLeft: '1.3rem', margin: 0 }}>
        {enUyumlu.map(({ a, b, g }) => (
          <li key={a.slug + b.slug} style={{ marginBottom: '0.4rem', fontSize: '0.92rem' }}>
            <Link href={`/burc-uyumu/${ciftSlug(a, b)}`} style={{ color: 'var(--text)', borderBottom: '1px solid rgba(181,115,74,0.35)' }}>{a.ad} ve {b.ad} uyumu</Link>
            <span style={{ color: 'var(--muted)' }}> · %{g}</span>
          </li>
        ))}
      </ol>

      <h2 style={h2}>Burç uyumu nasıl hesaplanır?</h2>
      <p style={p}>Astrolojide iki burcun uyumu en çok üç şeye bakılarak yorumlanır. İlki <strong>element</strong>: ateş (Koç, Aslan, Yay), toprak (Boğa, Başak, Oğlak), hava (İkizler, Terazi, Kova) ve su (Yengeç, Akrep, Balık). Aynı elementten burçlar birbirini kolay anlar; ateş ile hava, toprak ile su da birbirini besleyen ikililer sayılır.</p>
      <p style={p}>İkincisi burçlar arasındaki <strong>açı</strong>: zodyakta dört burç arayla duranlar (üçgen) en uyumlu, üç burç arayla duranlar (kare) en çok sürtüşen ikililer kabul edilir. Karşı karşıya duran burçlar ise birbirini hem çeker hem zorlar. Üçüncüsü <strong>nitelik</strong>: öncü burçlar başlatır, sabit burçlar sürdürür, değişken burçlar uyum sağlar.</p>
      <p style={p}>Bu sayfadaki puanlar bu geleneksel ilkelerden hesaplanıyor ve eğlence amaçlı. Gerçek bir ilişkiyi iki insanın emeği, iletişimi ve birbirine saygısı belirler; hiçbir burç kombinasyonu bir ilişkiyi tek başına başarılı ya da başarısız kılmaz.</p>

      <h2 style={h2}>Başka neler var?</h2>
      <p style={p}>
        Burcun yerine isimlerinize bakmak istersen <Link href="/isim-uyumu" style={{ color: 'var(--terra)' }}>isim uyumu hesaplamayı</Link>, doğum tarihlerinizle tarottaki kartınızı bulmak istersen <Link href="/tema-karti" style={{ color: 'var(--terra)' }}>tema kartı hesaplamayı</Link> dene.
        İlişkide neye ihtiyaç duyduğunu merak ediyorsan <Link href="/test/ruh-esi-testi-ruh-esin-nasil-biri" style={{ color: 'var(--terra)' }}>ruh eşi testini</Link> ya da diğer <Link href="/testler/kisilik-testleri" style={{ color: 'var(--terra)' }}>kişilik testlerimizi</Link> çözebilirsin.
      </p>
    </div>
  )
}
