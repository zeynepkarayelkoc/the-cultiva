export const revalidate = 300

import type { Metadata } from 'next'
import { EnQuizListesi, quizzesMetadata } from '../_liste/quizzes'

export async function generateMetadata(): Promise<Metadata> {
  return quizzesMetadata(1)
}

export default async function EnQuizzesPage() {
  return <EnQuizListesi sayfa={1} />
}
