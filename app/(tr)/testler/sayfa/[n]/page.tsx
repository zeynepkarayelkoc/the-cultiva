export const revalidate = 86400

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TestlerListesi, testlerMetadata } from '../../liste'
import { sayfaNo } from '@/lib/sayfalama'

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ n: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = sayfaNo((await params).n)
  return s ? testlerMetadata(s) : { title: 'Sayfa bulunamadı' }
}

export default async function TestlerSayfa({ params }: P) {
  const s = sayfaNo((await params).n)
  if (!s) notFound()
  return <TestlerListesi sayfa={s} />
}
