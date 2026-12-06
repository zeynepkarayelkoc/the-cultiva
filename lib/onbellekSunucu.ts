import { revalidatePath } from 'next/cache'
import { TEST_KATEGORILERI, kategoriYolu } from '@/lib/testKategori'
import { onbellekYollari } from '@/lib/translations'

/*
  Panelden ya da içerik API'lerinden kayıt yapılınca önbelleği temizler.

  Sayfalar 1 gün önbellekte (Vercel ISR yazma kotası, Aralık 2026). Bütün
  önbelleği her kayıtta temizlemek, botların gezdiği yüzlerce sayfayı yeniden
  yazdırıyordu; o yüzden yalnızca değişen sayfalar + liste sayfaları temizlenir.
  Diğer sayfalardaki "benzer testler / benzer yazılar" kutuları en geç bir
  günde güncellenir.

  hepsi = true yalnızca her sayfayı etkileyen seyrek değişiklikler için:
  site ayarları, kategori ve yazar düzenleme.
*/
export const GENEL_YOLLAR = [
  '/', '/en', '/testler', '/en/quizzes', '/sitemap.xml',
  ...TEST_KATEGORILERI.map(kategoriYolu),
]

export function onbellegiTemizle(yollar: string[] = [], hepsi = false): string[] {
  if (hepsi) {
    revalidatePath('/', 'layout')
    return ['(hepsi)']
  }
  const temiz = [...new Set([
    ...yollar.filter(y => typeof y === 'string' && y.startsWith('/') && y.length < 300),
    ...GENEL_YOLLAR,
  ])]
  const hepsiYollar = onbellekYollari(temiz)
  for (const y of hepsiYollar) revalidatePath(y)
  return hepsiYollar
}
