import type { Metadata } from 'next'
import Link from 'next/link'
import BilgiSayfasi, { ILETISIM_EPOSTA } from '@/components/BilgiSayfasi'
import { sayfaMetadata } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Hakkında',
    aciklama: 'The Cultiva; sanat, yaşam, sinema, kitap ve seyahat üzerine yazılar ve testler yayımlayan bağımsız bir çevrimiçi dergi.',
    yol: '/hakkinda',
  })
}

export default function Hakkinda() {
  return (
    <BilgiSayfasi baslik="The Cultiva hakkında" ust="Hakkında">
      <p>The Cultiva; sanat, yaşam, sinema, kitap ve seyahat üzerine yazan bağımsız bir çevrimiçi dergi. Bir tablonun arkasındaki hikâyeyi, bir şehrin gizli köşelerini ya da bir kavramın ne anlama geldiğini, merak eden herkesin okuyabileceği bir dille anlatmaya çalışıyoruz.</p>
      <h2>Ne yayımlıyoruz?</h2>
      <ul>
        <li><strong>Sanat yazıları:</strong> eser okumaları, sanatçı portreleri, akımlar ve kavramlar.</li>
        <li><strong>Yaşam, sinema ve kitap:</strong> deneme, inceleme ve rehber yazıları.</li>
        <li><strong>Seyahat:</strong> şehir ve müze rehberleri.</li>
        <li><strong>Testler:</strong> bilgini ölçen <Link href="/testler">bilgi testleri</Link> ve eğlenceli kişilik testleri.</li>
      </ul>
      <h2>Nasıl çalışıyoruz?</h2>
      <p>Yazılarımızdaki tarih, isim, müze ve eser bilgilerini müzelerin kendi kaynakları ve güvenilir yayınlarla kontrol ediyoruz. Yorum ile olguyu ayırmaya, doğrulanamayan rivayetleri açıkça belirtmeye özen gösteriyoruz. Bir hata görürseniz bize yazın, düzeltip yazıyı güncelliyoruz.</p>
      <p>Sitenin bir bölümü İngilizce de yayımlanıyor: <Link href="/en">The Cultiva in English</Link>.</p>
      <h2>Bize ulaşın</h2>
      <p>Öneri, düzeltme ve iş birliği için: <a href={`mailto:${ILETISIM_EPOSTA}`}>{ILETISIM_EPOSTA}</a>. Ayrıntılar <Link href="/iletisim">iletişim</Link> sayfasında.</p>
    </BilgiSayfasi>
  )
}
