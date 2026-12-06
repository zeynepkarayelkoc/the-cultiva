import type { Viewport } from 'next'
import KokDuzen, { kokMetadata } from '@/components/KokDuzen'

// Türkçe sayfaların kök düzeni: <html lang="tr">. Ortak kabuk components/KokDuzen.tsx.

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export async function generateMetadata() {
  return kokMetadata('tr')
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <KokDuzen dil="tr">{children}</KokDuzen>
}
