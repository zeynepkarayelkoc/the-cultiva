import { createPublicClient } from '@/lib/supabase/public'
import type { Quiz } from '@/lib/quiz'
import type { Dil } from '@/lib/i18n'

// Test sayfaları (/test/<slug> ve /en/quiz/<slug>) aynı veriyi kullanıyor.

export async function testGetir(slug: string) {
  const supabase = createPublicClient(300)
  const { data } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(*, quiz_options(*)), quiz_outcomes(*)')
    .eq('slug', slug)
    .single()
  return data as Quiz | null
}

export type IlgiliTest = { slug: string; title: string; type: string }

type TestOzet = { slug: string; title: string; type: string; category: string | null; play_count: number | null; created_at: string }

/*
  Bir testin "küme"si: aynı kümedeki testler birbirine bağlanıyor.
  Eskiden her sayfanın altında en çok çözülen aynı 8 test vardı (çoğu şehir
  testi); Friends'i çözen birine İzmir öneriliyordu ve yeni testler hiç bağlantı
  almıyordu. Kümeler slug'dan çıkarılıyor, yeni test eklenince kendiliğinden katılıyor.
*/
function kume(t: { slug: string; type: string; category: string | null }): string {
  const s = t.slug
  if (/besiktas|fenerbahce|galatasaray|trabzonspor|futbol/.test(s)) return 'takim'
  if (/greek|god|mytholog|mitoloj|odysseia|tanri|creature|yaratik|parent|percy|demigod/.test(s)) return 'mitoloji'
  if (/fanisin|karakter|karaktersin|character|hogwarts|harry-potter|friends|sorting|dizi/.test(s)) return 'dizi-karakter'
  if (/^ne-kadar-[a-z]+l[iu]s[iu]n$/.test(s)) return 'sehir'
  if (/sanat|art-|ressam|tablo|painting|monet|van-gogh|akim/.test(s)) return 'sanat'
  return t.type === 'bilgi' ? 'bilgi' : 'kisilik'
}

/**
 * Bir testin altında önerilecek testler (aynı dil).
 * Sıra: aynı kümedekiler (çok çözülen önce), aynı kategori/tipteki diğerleri,
 * ve her zaman en yeni 2 test: yüksek trafikli sayfalardan yeni testlere
 * bağlantı gitsin, Google onları daha çabuk bulsun.
 */
export async function digerTestleriGetir(haric: { slug: string; type: string; category: string | null }, dil: Dil, adet = 10): Promise<IlgiliTest[]> {
  const supabase = createPublicClient(300)
  const { data } = await supabase
    .from('quizzes')
    .select('slug, title, type, category, play_count, created_at')
    .eq('published', true)
    .eq('lang', dil)
    .neq('slug', haric.slug)
  const hepsi = (data ?? []) as TestOzet[]
  if (!hepsi.length) return []

  const k = kume(haric)
  const puan = (t: TestOzet) =>
    (kume(t) === k ? 10 : 0) + (t.category && t.category === haric.category ? 3 : 0) + (t.type === haric.type ? 1 : 0)
  const sirali = [...hepsi].sort((a, b) => puan(b) - puan(a) || (b.play_count ?? 0) - (a.play_count ?? 0))

  const enYeni = [...hepsi].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 2)
  const secilen = sirali.filter(t => !enYeni.includes(t)).slice(0, adet - enYeni.length)
  return [...secilen, ...enYeni].map(({ slug, title, type }) => ({ slug, title, type }))
}

/** Yayındaki testler, dile göre. */
export async function testListesi(dil: Dil) {
  const supabase = createPublicClient(300)
  const { data } = await supabase
    .from('quizzes')
    .select('id,slug,title,description,cover_url,type,category,play_count')
    .eq('published', true)
    .eq('lang', dil)
    .order('created_at', { ascending: false })
  return data ?? []
}
