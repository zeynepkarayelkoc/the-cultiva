export const revalidate = 86400

import type { Metadata } from 'next'
import { TestlerListesi, testlerMetadata } from './liste'

export async function generateMetadata(): Promise<Metadata> {
  return testlerMetadata(1)
}

export default async function TestlerPage() {
  return <TestlerListesi sayfa={1} />
}
