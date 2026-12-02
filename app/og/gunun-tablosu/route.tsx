import { kartResmi } from '@/lib/ogKart'

export async function GET() {
  return kartResmi({ ust: 'Günlük sanat oyunu', baslik: 'Günün Tablosu', alt: 'Bu ayrıntı hangi tablodan? →' })
}
