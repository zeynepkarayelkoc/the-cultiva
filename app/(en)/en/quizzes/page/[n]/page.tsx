export const revalidate = 86400

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EnQuizListesi, quizzesMetadata } from '../../../_liste/quizzes'
import { sayfaNo } from '@/lib/sayfalama'

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ n: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = sayfaNo((await params).n)
  return s ? quizzesMetadata(s) : { title: 'Page not found' }
}

export default async function EnQuizzesSayfa({ params }: P) {
  const s = sayfaNo((await params).n)
  if (!s) notFound()
  return <EnQuizListesi sayfa={s} />
}
