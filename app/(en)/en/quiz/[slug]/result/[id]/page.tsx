import type { Metadata } from 'next'
import { sonucMetadata, SonucSayfasi } from '@/lib/sonucPaylasim'

export const revalidate = 86400
export function generateStaticParams() { return [] }

type P = { params: Promise<{ slug: string; id: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, id } = await params
  return sonucMetadata(slug, id, 'en')
}

export default async function Page({ params }: P) {
  const { slug, id } = await params
  return <SonucSayfasi slug={slug} id={id} dil="en" />
}
