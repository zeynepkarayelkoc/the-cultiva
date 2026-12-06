export const revalidate = 86400

import type { Metadata } from 'next'
import { EnAnasayfa, enMetadata } from './_liste/anasayfa'

export async function generateMetadata(): Promise<Metadata> {
  return enMetadata(1)
}

export default async function EnHome() {
  return <EnAnasayfa sayfa={1} />
}
