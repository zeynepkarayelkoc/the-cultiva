export const revalidate = 86400

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { KategoriListesi, kategoriMetadata } from '../../liste'
import { sayfaNo } from '@/lib/sayfalama'

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ kategori: string; n: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { kategori, n } = await params
  const s = sayfaNo(n)
  return s ? kategoriMetadata(kategori, s) : { title: 'Sayfa bulunamadı' }
}

export default async function KategoriSayfa({ params }: P) {
  const { kategori, n } = await params
  const s = sayfaNo(n)
  if (!s) notFound()
  return <KategoriListesi kategori={kategori} sayfa={s} />
}
