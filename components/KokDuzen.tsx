import type { Metadata } from 'next'
import { Open_Sans, Playfair_Display } from 'next/font/google'
import '@/app/globals.css'
import SiteChrome from '@/components/SiteChrome'
import SiteFooter from '@/components/SiteFooter'
import ReklamEngeliNotu from '@/components/ReklamEngeliNotu'
import { siteAyarlari } from '@/lib/siteSettings'
import { SITE_ADRES } from '@/lib/seo'

// Google AdSense yayıncı kimliği (hesap: adsense.google.com, pub-8048861879926764).
// public/ads.txt ile aynı olmalı.
// Yazı tipleri siteyle birlikte sunuluyor (next/font). Eskiden globals.css'te
// Google Fonts @import vardı: mobilde CSS -> fonts.googleapis -> fonts.gstatic
// zinciri ilk boyamayı ~2 sn geciktiriyordu.
const openSans = Open_Sans({ subsets: ['latin', 'latin-ext'], weight: ['300', '400', '500', '600'], style: ['normal', 'italic'], display: 'swap', variable: '--font-open-sans' })
const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext'], weight: ['400', '500'], style: ['normal', 'italic'], display: 'swap', variable: '--font-playfair' })

const ADSENSE_PUBLISHER_ID = 'ca-pub-8048861879926764'

// Google Analytics 4 (eski loveinartsz mülkü, akış thecultiva.com'u da ölçer)
const GA_ID = 'G-P101RRVZ7Y'

// Onay modu: AEA, Birleşik Krallık ve İsviçre'de reklam/ölçüm çerezleri onay gelene
// kadar kapalı. Onayı AdSense'in Gizlilik ve mesajlaşma (CMP) mesajı günceller.
const ONAY_BOLGELERI = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']

/*
  Sitenin iki kök düzeni var: app/(tr)/layout.tsx ve app/(en)/layout.tsx.
  İkisi de bu dosyayı kullanır; fark yalnızca <html lang> ve og:locale.
  Eskiden tek kök düzen her sayfaya <html lang="tr"> basıyordu, İngilizce
  sayfalar dili yalnızca tarayıcıda JS ile düzeltiyordu. Ahrefs ve arama
  motorları ham HTML'de "tr" görüp hreflang ile çelişki raporluyordu.
  İki grup arasında gezinmek tam sayfa yüklemesi yapar (Next.js kuralı).
*/
export type KokDil = 'tr' | 'en'

// Başlık, açıklama ve site ikonu panelden (Ayarlar) yönetilir.
export async function kokMetadata(dil: KokDil): Promise<Metadata> {
  const a = await siteAyarlari()
  return {
    // Göreli adreslerin mutlak hale gelmesi için. Bu olmadan Next.js
    // OG görsellerini çözemez ve derlemede uyarı verir.
    metadataBase: new URL(SITE_ADRES),
    title: {
      default: a.site_title,
      // Alt sayfalar kendi başlığını verir; vermeyen olursa site adı eklensin.
      template: '%s | The Cultiva',
    },
    description: a.site_description,
    applicationName: 'The Cultiva',
    // AdSense site doğrulaması (meta etiketi yöntemi)
    other: { 'google-adsense-account': ADSENSE_PUBLISHER_ID },
    // Arama motorlarına açık olduğumuzu ve zengin önizleme istediğimizi söyler.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: a.favicon_url,
      shortcut: a.favicon_url,
      apple: a.apple_icon_url,
    },
    openGraph: {
      title: a.site_title,
      description: a.site_description,
      siteName: 'The Cultiva',
      locale: dil === 'en' ? 'en_US' : 'tr_TR',
      type: 'website',
      url: SITE_ADRES,
    },
  }
}

export default function KokDuzen({ dil, children }: { dil: KokDil; children: React.ReactNode }) {
  return (
    <html lang={dil} className={`${openSans.variable} ${playfair.variable}`}>
      <head>
        {/* Google Analytics 4 + onay modu (consent mode v2) */}
        <script dangerouslySetInnerHTML={{ __html: `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(ONAY_BOLGELERI)},wait_for_update:500});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}');` }} />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        {/* Google AdSense. Düz <script>: AdSense'in doğrulama taraması kodu
            ham HTML'de görmek istiyor; next/script bunu sonradan ekliyordu. */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SiteChrome />
        <main>{children}</main>
        <SiteFooter />
        <ReklamEngeliNotu />
      </body>
    </html>
  )
}
