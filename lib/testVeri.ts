import { createPublicClient } from '@/lib/supabase/public'
import type { Quiz } from '@/lib/quiz'
import type { Dil } from '@/lib/i18n'
import { yaziDili } from '@/lib/translations'

// Test sayfaları (/test/<slug> ve /en/quiz/<slug>) aynı veriyi kullanıyor.

export async function testGetir(slug: string) {
  const supabase = createPublicClient(86400)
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
export function kume(t: { slug: string; type: string; category: string | null }): string {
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
  const supabase = createPublicClient(86400)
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
  const supabase = createPublicClient(86400)
  const { data } = await supabase
    .from('quizzes')
    .select('id,slug,title,description,cover_url,type,category,play_count')
    .eq('published', true)
    .eq('lang', dil)
    .order('created_at', { ascending: false })
  return data ?? []
}

/* ---------- Testten yazılara köprü ----------
   Trafiğin neredeyse tamamı testlere geliyor, yazılar Google'da tıklanmıyor.
   Test sayfasının altında konuyla ilgili 3 yazı gösteriyoruz: okur siteye
   derinleşsin, Google da yazıları güçlü sayfalardan gelen bağlantılarla bulsun.
   Eşleştirme: test başlığıyla yazı başlığında ortak anlamlı kelime, yoksa
   testin kümesine uyan kategori. Dil her zaman aynı (TR teste TR yazı). */

export type IlgiliYazi = { slug: string; title: string; excerpt: string | null }

const DURAK = new Set(['hangi', 'karakterisin', 'karaktersin', 'karakteri', 'testi', 'test', 'quiz', 'kadar', 'ne', 'nasil', 'gercekten',
  'biliyorsun', 'taniyorsun', 'taniyor', 'musun', 'misin', 'sen', 'senin', 'bir', 'icin', 'olan', 'soruda', 'soru', 'which', 'what', 'are',
  'you', 'your', 'the', 'and', 'how', 'well', 'know', 'quiz', 'personality', 'character', 'kac', 'tanesini', 'bilirsin', 'kacini'])

function kelimeler(s: string) {
  return s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')
    .replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !DURAK.has(w))
}

// Kelime eşleşmesi yoksa yalnızca sanat ve mitoloji testlerinde kategoriyle doldur.
// Şehir, dizi ve takım testlerinde bu alakasız yazılar getiriyordu (İzmir testine rokoko yazısı).
const KUME_KATEGORI: Record<string, string[]> = {
  sanat: ['sanat'], mitoloji: ['sanat'],
}

export async function ilgiliYazilar(test: { slug: string; title: string; type: string; category: string | null }, dil: Dil, adet = 3): Promise<IlgiliYazi[]> {
  const supabase = createPublicClient(86400)
  const { data } = await supabase
    .from('posts')
    .select('slug, title, excerpt, category')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(500)
  const yazilar = ((data ?? []) as { slug: string; title: string; excerpt: string | null; category: string | null }[])
    .filter(y => yaziDili(y.slug) === dil)
  if (!yazilar.length) return []

  const aranan = new Set(kelimeler(test.title))
  const kategoriler = KUME_KATEGORI[kume(test)] ?? []
  const puanli = yazilar.map(y => {
    const ortak = kelimeler(y.title).filter(w => aranan.has(w) || [...aranan].some(a => a.length >= 5 && (w.startsWith(a.slice(0, 5)))))
    return { y, puan: ortak.length * 10 + (y.category && kategoriler.includes(y.category) ? 1 : 0) }
  // Test adında birden çok anlamlı kelime varsa (Altı Üstü İstanbul) en az ikisi eşleşsin;
  // yoksa tek "istanbul" kelimesi alakasız İstanbul yazılarını getiriyordu.
  }).filter(p => p.puan >= (kategoriler.length ? 1 : aranan.size >= 2 ? 20 : 10))
  // Kelime eşleşmesi önce; yalnızca kategoriyle eşleşenlerden en yeni olanlar sona
  puanli.sort((a, b) => b.puan - a.puan)
  return puanli.slice(0, adet).map(({ y }) => ({ slug: y.slug, title: y.title, excerpt: y.excerpt }))
}

/** Yazının altında gösterilecek testler: yazı başlığıyla test başlığında ortak anlamlı kelime. */
export async function yaziIcinTestler(baslik: string, dil: Dil, adet = 2): Promise<IlgiliTest[]> {
  const supabase = createPublicClient(86400)
  const { data } = await supabase
    .from('quizzes')
    .select('slug, title, type, play_count')
    .eq('published', true)
    .eq('lang', dil)
  const aranan = new Set(kelimeler(baslik))
  if (!aranan.size) return []
  return ((data ?? []) as (IlgiliTest & { play_count: number | null })[])
    .map(t => ({ t, puan: kelimeler(t.title).filter(w => aranan.has(w)).length }))
    .filter(x => x.puan > 0)
    .sort((a, b) => b.puan - a.puan || (b.t.play_count ?? 0) - (a.t.play_count ?? 0))
    .slice(0, adet)
    .map(({ t }) => ({ slug: t.slug, title: t.title, type: t.type }))
}

/** Yazının altında "İlgili yazılar": aynı dil, önce başlıkta ortak kelime, sonra aynı kategoriden yeni yazılar. */
export async function benzerYazilar(post: { slug: string; title: string; category: string | null }, dil: Dil, adet = 3): Promise<IlgiliYazi[]> {
  const supabase = createPublicClient(86400)
  const { data } = await supabase
    .from('posts')
    .select('slug, title, excerpt, category, created_at')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(600)
  const aranan = new Set(kelimeler(post.title))
  return ((data ?? []) as { slug: string; title: string; excerpt: string | null; category: string | null }[])
    .filter(y => y.slug !== post.slug && yaziDili(y.slug) === dil)
    .map((y, i) => ({ y, puan: kelimeler(y.title).filter(w => aranan.has(w)).length * 10 + (y.category === post.category ? 3 : 0) - i / 1000 }))
    .filter(x => x.puan > 0)
    .sort((a, b) => b.puan - a.puan)
    .slice(0, adet)
    .map(({ y }) => ({ slug: y.slug, title: y.title, excerpt: y.excerpt }))
}
