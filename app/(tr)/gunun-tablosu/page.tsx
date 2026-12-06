import type { Metadata } from 'next'
import Link from 'next/link'
import GununTablosu from '@/components/GununTablosu'
import { sayfaMetadata } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Günün Tablosu: Ünlü Tabloyu Ayrıntısından Tahmin Et',
    aciklama: 'Her gün bir ünlü tablo, önce yalnızca küçük bir ayrıntısıyla. 6 tahminde bil, serini koru, sonucunu paylaş. Sanat severler için günlük oyun.',
    yol: '/gunun-tablosu',
    gorsel: '/og/gunun-tablosu',
    dilAlternatifleri: { tr: '/gunun-tablosu', en: '/en/guess-the-painting', 'x-default': '/en/guess-the-painting' },
  })
}

export default function Page() {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>günlük oyun</p>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 400, margin: '0 0 0.6rem' }}>Günün Tablosu</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
          Bu ayrıntı hangi ünlü tablodan? 6 hakkın var; her yanlış tahminde görsel biraz uzaklaşır.
        </p>
      </header>

      <GununTablosu />

      <section style={{ marginTop: '3.5rem', fontSize: '0.92rem', lineHeight: 1.8, color: 'var(--muted)' }}>
        <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 500, color: 'var(--text)' }}>Nasıl oynanır?</h2>
        <ul style={{ paddingLeft: '1.2rem' }}>
          <li>Her gün herkese aynı tablo gelir. Yeni tablo gece yarısı (Türkiye saati) açılır.</li>
          <li>Tablonun adını yazmaya başla, listeden seç. Türkçe ya da İngilizce adıyla, ressamın adıyla da arayabilirsin.</li>
          <li>🟩 doğru, 🟨 aynı ressamın başka bir tablosu, 🟥 yanlış, ⬛ pas.</li>
          <li>İki yanlıştan sonra tablonun yılı, dört yanlıştan sonra ressamı ipucu olarak çıkar.</li>
          <li>Sonucunu emoji kutularıyla paylaş, kimseye cevabı söylemeden.</li>
        </ul>
        <p>
          Tablolar Rönesans'tan modern sanata kadar dünyanın en tanınan eserlerinden seçiliyor; görseller kamu malı müze görüntüleri.
          Daha fazlası için <Link href="/test/unlu-tablolar-testi-kacini-gercekten-taniyorsun" style={{ color: 'var(--terra)' }}>ünlü tablolar testimizi</Link> çöz
          ya da <Link href="/sanat" style={{ color: 'var(--terra)' }}>sanat yazılarımıza</Link> göz at.
        </p>
      </section>
    </div>
  )
}
