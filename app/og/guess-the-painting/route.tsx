import { kartResmi } from '@/lib/ogKart'

export async function GET() {
  return kartResmi({ ust: 'Daily art game', baslik: 'Guess the Painting', alt: 'Which famous painting is this detail from? →' })
}
