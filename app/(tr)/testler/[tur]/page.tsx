export const revalidate = 86400

import type { Metadata } from 'next'
import TestKategoriSayfasi, { testKategoriMetadata } from '@/components/TestKategoriSayfasi'

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ tur: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return testKategoriMetadata((await params).tur, 'tr')
}

export default async function Sayfa({ params }: P) {
  return <TestKategoriSayfasi tur={(await params).tur} dil="tr" />
}
