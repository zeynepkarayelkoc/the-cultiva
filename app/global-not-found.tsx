import type { Metadata } from 'next'
import KokDuzen from '@/components/KokDuzen'

/*
  Hiçbir rotaya uymayan adreslerin 404 sayfası. Site iki kök düzene bölündüğü
  için (app/(tr), app/(en)) Next.js bunu tek düzenden üretemiyor; bu dosya
  kendi <html>'ini KokDuzen ile kuruyor. Rota içinden çağrılan notFound()
  ise grubun kendi not-found.tsx dosyasını kullanır.
*/
export const metadata: Metadata = {
  title: 'Sayfa bulunamadı',
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <KokDuzen dil="tr">
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '3rem', color: '#8b2635' }}>404</h1>
        <p style={{ color: '#6a5a4a' }}>Sayfa bulunamadı. <span lang="en">Page not found.</span></p>
        <a href="/" style={{ color: '#8b2635', fontSize: '0.85rem' }}>← Ana sayfaya dön</a>
        <a href="/en" lang="en" style={{ color: '#8b2635', fontSize: '0.85rem' }}>← Back to the English homepage</a>
      </div>
    </KokDuzen>
  )
}
