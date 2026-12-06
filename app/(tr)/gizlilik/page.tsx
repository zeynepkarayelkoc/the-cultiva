import type { Metadata } from 'next'
import Link from 'next/link'
import BilgiSayfasi, { ILETISIM_EPOSTA } from '@/components/BilgiSayfasi'
import { sayfaMetadata } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Gizlilik Politikası ve Çerezler',
    aciklama: 'The Cultiva hangi verileri topluyor, çerezleri ve Google reklamlarını nasıl kullanıyor, haklarınız neler.',
    yol: '/gizlilik',
    dilAlternatifleri: { tr: '/gizlilik', en: '/en/privacy', 'x-default': '/gizlilik' },
  })
}

export default function Gizlilik() {
  return (
    <BilgiSayfasi baslik="Gizlilik politikası ve çerezler" ust="Son güncelleme: 1 Aralık 2026">
      <p>Bu sayfa, thecultiva.com adresindeki sitemizi kullanırken hangi bilgilerin toplandığını ve nasıl kullanıldığını açıklar. Sorularınız için: <a href={`mailto:${ILETISIM_EPOSTA}`}>{ILETISIM_EPOSTA}</a>.</p>

      <h2>Topladığımız bilgiler</h2>
      <ul>
        <li><strong>Üyelik:</strong> Üye olursanız e-posta adresiniz ve seçtiğiniz kullanıcı adı, test sonuçlarınızı kaydetmek ve sıralama tablosunu göstermek için saklanır.</li>
        <li><strong>Test sonuçları:</strong> Üyeyseniz çözdüğünüz testler ve puanlarınız hesabınızla birlikte tutulur. Üye olmadan çözülen testlerde kişisel veri saklanmaz; yalnızca toplam çözülme sayısı artar.</li>
        <li><strong>Teknik bilgiler:</strong> Siteyi barındıran hizmet sağlayıcılar, güvenlik ve hata takibi için IP adresi, tarayıcı türü ve ziyaret zamanı gibi standart sunucu kayıtları tutabilir.</li>
        <li><strong>İletişim:</strong> Bize e-posta gönderirseniz yalnızca size yanıt vermek için kullanılır.</li>
      </ul>

      <h2>Çerezler</h2>
      <p>Çerezler, tarayıcınıza kaydedilen küçük metin dosyalarıdır. Sitemizde şu amaçlarla kullanılır:</p>
      <ul>
        <li><strong>Zorunlu çerezler:</strong> oturum açık kalsın, tercihleriniz (örneğin kapattığınız dil önerisi) hatırlansın diye.</li>
        <li><strong>Ölçüm çerezleri:</strong> hangi sayfaların okunduğunu toplu olarak anlamak için ziyaret istatistiği araçları kullanabiliriz.</li>
        <li><strong>Reklam çerezleri:</strong> aşağıda anlatılan Google reklamları için.</li>
      </ul>
      <p>Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz; bu durumda bazı özellikler (örneğin oturum açma) çalışmayabilir.</p>

      <h2>Google AdSense ve üçüncü taraf reklamlar</h2>
      <p>Sitemizde Google AdSense aracılığıyla reklam gösterilebilir.</p>
      <ul>
        <li>Google dahil üçüncü taraf sağlayıcılar, bu siteye ve internetteki diğer sitelere önceki ziyaretlerinize dayalı reklamlar sunmak için çerezler kullanır.</li>
        <li>Google'ın reklam çerezlerini kullanması, Google ve iş ortaklarının bu siteye ve/veya internetteki diğer sitelere yaptığınız ziyaretlere göre size reklam sunmasını sağlar.</li>
        <li>Kişiselleştirilmiş reklamları <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> sayfasından kapatabilirsiniz. Üçüncü taraf sağlayıcıların çerezlerini <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info</a> adresinden de devre dışı bırakabilirsiniz.</li>
        <li>Google'ın verileri nasıl kullandığı hakkında: <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google iş ortağı sitelerdeki veri kullanımı</a>.</li>
      </ul>
      <p>Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'den gelen ziyaretçilere reklam çerezleri kullanılmadan önce onay sorulur.</p>

      <h2>Bilgilerin paylaşılması</h2>
      <p>Kişisel verilerinizi satmıyoruz. Veriler yalnızca siteyi çalıştırmak için kullandığımız hizmet sağlayıcılarda (barındırma, veritabanı, reklam ve ölçüm hizmetleri) ve yasal zorunluluk olduğunda yetkili mercilerle paylaşılabilir. Bu sağlayıcıların bazıları yurt dışında bulunabilir.</p>

      <h2>Haklarınız (KVKK ve GDPR)</h2>
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu ve geçerli olduğu durumlarda Avrupa Genel Veri Koruma Tüzüğü kapsamında; verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme ve işlenmesine itiraz etme haklarınız vardır. Hesabınızın ve verilerinizin silinmesi dahil talepleriniz için <a href={`mailto:${ILETISIM_EPOSTA}`}>{ILETISIM_EPOSTA}</a> adresine yazabilirsiniz.</p>

      <h2>Çocuklar</h2>
      <p>Sitemiz 13 yaşından küçük çocuklara yönelik değildir ve bilerek onlardan kişisel veri toplamayız.</p>

      <h2>Değişiklikler</h2>
      <p>Bu politikayı zaman zaman güncelleyebiliriz. Güncel hali her zaman bu sayfadadır. Ayrıca bkz. <Link href="/hakkinda">hakkında</Link> ve <Link href="/iletisim">iletişim</Link>.</p>
    </BilgiSayfasi>
  )
}
