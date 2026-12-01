import type { Metadata, Viewport } from 'next'
import './globals.css'
import SiteChrome from '@/components/SiteChrome'
import SiteFooter from '@/components/SiteFooter'
import { siteAyarlari } from '@/lib/siteSettings'
import { SITE_ADRES } from '@/lib/seo'

// Google AdSense yayıncı kimliği (hesap: adsense.google.com, pub-8048861879926764).
// public/ads.txt ile aynı olmalı.
const ADSENSE_PUBLISHER_ID = 'ca-pub-8048861879926764'

// Başlık, açıklama ve site ikonu panelden (Ayarlar) yönetilir.
export async function generateMetadata(): Promise<Metadata> {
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
      locale: 'tr_TR',
      type: 'website',
      url: SITE_ADRES,
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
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
      </body>
    </html>
  )
}
