import type { Viewport } from 'next'
import KokDuzen, { kokMetadata } from '@/components/KokDuzen'

// İngilizce sayfaların kök düzeni (/en/... ve İngilizce yazılar): <html lang="en">. Ortak kabuk components/KokDuzen.tsx.

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export async function generateMetadata() {
  return kokMetadata('en')
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <KokDuzen dil="en">{children}</KokDuzen>
}
