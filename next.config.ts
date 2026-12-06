import type { NextConfig } from 'next'
import { ingilizceSluglar } from './lib/translations'

/*
  Eski adres yönlendirmeleri.

  Bir yazının slug'ı değiştiğinde eski adres 404 vermeye başlar. Google o adresi
  yıllardır tanıyorsa biriken bütün değer çöpe gider. 301 (kalıcı) yönlendirme
  o değeri yeni adrese taşır.

  permanent: true -> 301. Yeni bir slug değişikliği olursa buraya bir satır ekle.
*/
const eskiAdresler = [
  // Google'ın arama sonuçlarında hâlâ tuttuğu, artık var olmayan adres
  { kaynak: '/yazi/medusa-symbolism-in-art', hedef: '/yazi/medusas-revenge' },
  // Kasım 2026: kötü karakterli sürüm, Google'da sıralanan eski adrese taşındı.
  { kaynak: '/test/tasacak-bu-deniz-de-hangi-karaktersin', hedef: '/test/hangi-tasacak-bu-deniz-karakterisin' },
  // Aralık 2026: yazar adı "Kadriye" olarak kısaltılmış, eski yazılarda eski adres var (Ahrefs 404).
  { kaynak: '/yazar/kadriye-akcesme', hedef: '/yazar/kadriye' },
]

const nextConfig: NextConfig = {
  experimental: {
    // Sitenin iki kök düzeni var (app/(tr) ve app/(en)); eşleşmeyen adreslerin
    // 404 sayfası tek bir düzenden üretilemediği için app/global-not-found.tsx.
    globalNotFound: true,
  },
  /*
    Güvenlik başlıkları (Aralık 2026). Tam bir CSP yok: AdSense ve Analytics
    çok sayıda alan adından betik yüklüyor, katı bir CSP reklamları bozar.
    frame-ancestors 'self': site (özellikle /admin) başka sitelere gömülüp
    tıklama kandırmacasına (clickjacking) kullanılamaz.
  */
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
  async redirects() {
    return [
      ...eskiAdresler.map(y => ({
        source: y.kaynak,
        destination: y.hedef,
        permanent: true,
      })),
      // İç rota; dışarıdan açılırsa asıl adrese gönder (kopya sayfa olmasın).
      { source: '/en-yazi/:slug', destination: '/yazi/:slug', permanent: true },
    ]
  },
  /*
    İngilizce yazılar /yazi/<slug> adresinde kalır ama İngilizce kök düzenden
    (<html lang="en">) sunulmalı. Bu yüzden içeriden app/(en)/en-yazi/[slug]
    rotasına yönlendiriliyor (rewrite: adres çubuğu değişmez).
    Liste lib/translations.ts'ten geliyor: yeni İngilizce yazı oraya eklenip
    push edilince bu kural da kendiliğinden genişler.
  */
  async rewrites() {
    return {
      beforeFiles: ingilizceSluglar().map(slug => ({
        source: `/yazi/${slug}`,
        destination: `/en-yazi/${slug}`,
      })),
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
