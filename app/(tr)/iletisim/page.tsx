import type { Metadata } from 'next'
import Link from 'next/link'
import BilgiSayfasi, { ILETISIM_EPOSTA } from '@/components/BilgiSayfasi'
import { sayfaMetadata } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'İletişim',
    aciklama: 'The Cultiva ile iletişime geçin: öneri, düzeltme, iş birliği ve reklam talepleri.',
    yol: '/iletisim',
  })
}

export default function Iletisim() {
  return (
    <BilgiSayfasi baslik="İletişim" ust="Contact">
      <p>Bir yazıyla ilgili öneriniz, gördüğünüz bir hata, iş birliği ya da reklam talebiniz varsa bize e-postayla yazabilirsiniz:</p>
      <p style={{ fontSize: '1.2rem' }}><a href={`mailto:${ILETISIM_EPOSTA}`}>{ILETISIM_EPOSTA}</a></p>
      <p>Genellikle birkaç iş günü içinde dönüş yapıyoruz.</p>
      <h2>Hata bildirimi</h2>
      <p>Bir tarih, isim ya da bilgi yanlışsa yazının adresini ve düzeltmeyi eklemeniz işimizi hızlandırır. Doğrulanan düzeltmeleri yazıya işliyoruz.</p>
      <h2>Kişisel verileriniz</h2>
      <p>Verilerinizle ilgili talepleriniz için de aynı adresi kullanabilirsiniz. Ayrıntılar <Link href="/gizlilik">gizlilik politikası</Link> sayfasında.</p>
      <p lang="en" style={{ marginTop: '2rem', color: 'rgba(42,31,24,0.6)' }}>English: for suggestions, corrections or partnerships, email us at the address above.</p>
    </BilgiSayfasi>
  )
}
