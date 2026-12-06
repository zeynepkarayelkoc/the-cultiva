export const revalidate = 86400

import type { Metadata } from 'next'
import { KategoriListesi, kategoriMetadata } from './liste'

// Boş dizi kasıtlı: params request-time API; bu olmadan rota önbelleğe alınmaz.
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: { params: Promise<{ kategori: string }> }): Promise<Metadata> {
  const { kategori } = await params
  return kategoriMetadata(kategori, 1)
}

export default async function KategoriPage({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params
  return <KategoriListesi kategori={kategori} sayfa={1} />
}
