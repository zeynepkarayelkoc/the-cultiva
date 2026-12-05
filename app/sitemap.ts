import { TEST_KATEGORILERI, kategoriYolu } from '@/lib/testKategori'
import { BURCLAR, TUM_CIFTLER, ciftSlug } from '@/lib/burclar'
import { SIGNS, ALL_PAIRS, pairSlug } from '@/lib/zodiac'
import { KARTLAR } from '@/lib/temaKarti'
import { BIRTH_CARDS } from '@/lib/tarotBirthCard'
import { SAYILAR } from '@/lib/yasamYolu'
import { MELEK_SAYILARI } from '@/lib/melekSayilari'
import { LIFE_PATHS } from '@/lib/lifePath'
import { ANGEL_NUMBERS } from '@/lib/angelNumbers'
import type { MetadataRoute } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import { authorSlug } from '@/lib/authorSlug'
import { testYolu } from '@/lib/i18n'
import { SITE_ADRES } from '@/lib/seo'
import { dilAlternatifleri } from '@/lib/translations'

/*
  Site haritası. Google'ın bütün yazıları tek tek keşfetmesini beklemek yerine
  hepsini tek listede veriyoruz. Search Console'a bu adres gönderildi:
  https://www.thecultiva.com/sitemap.xml

  DİKKAT - burada "export const revalidate" KULLANMA.

  sitemap.ts bir metadata rotası ve Next.js bunu derleme anında statik dosyaya
  çeviriyor. revalidate bu rotada çalışmıyor: dosya yalnızca yeni bir deploy
  yapıldığında değişiyor. Bir dönem revalidate = 86400 yazılıydı ve site haritası
  haftalarca donup kaldı; panelden eklenen yeni testler ve yazılar içine hiç
  girmedi, dolayısıyla Google onları göremedi.

  Metadata rotasını taze tutmanın yolu dinamik yapmak. Site haritasını yalnızca
  arama motoru tarayıcıları çağırdığı için istek başına birkaç sorgu sorun değil.
*/
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 0 = önbelleksiz. Site haritası her zaman güncel içeriği göstermeli.
  const supabase = createPublicClient(0)

  // updated_at yalnızca içerik değişince yenilenir (bkz. updated-at-ekle.sql).
  // Sorgu hata verirse site haritası boş kalmasın diye updated_at'siz sorguya düşüyoruz.
  const yaziSorgusu = async (): Promise<{ data: { slug: string; created_at: string | null; updated_at?: string | null; author_name: string | null }[] | null }> => {
    const ilk = await supabase.from('posts')
      .select('slug, created_at, updated_at, author_name')
      .eq('published', true)
      .order('created_at', { ascending: false })
    if (!ilk.error) return ilk
    return supabase.from('posts')
      .select('slug, created_at, author_name')
      .eq('published', true)
      .order('created_at', { ascending: false })
  }
  const [yazilar, kategoriler, testler] = await Promise.all([
    yaziSorgusu(),
    supabase.from('categories').select('slug').order('sort_order'),
    supabase.from('quizzes').select('slug, created_at, lang').eq('published', true),
  ])

  const bugun = new Date()

  const sabitler: MetadataRoute.Sitemap = [
    { url: SITE_ADRES,                     lastModified: bugun, changeFrequency: 'daily',  priority: 1, alternates: { languages: { tr: SITE_ADRES, en: `${SITE_ADRES}/en`, 'x-default': SITE_ADRES } } },
    { url: `${SITE_ADRES}/testler`,        lastModified: bugun, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_ADRES}/testler/siralama`, lastModified: bugun, changeFrequency: 'daily', priority: 0.4 },
    { url: `${SITE_ADRES}/burc-uyumu`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...BURCLAR.map(b => ({ url: `${SITE_ADRES}/burc-uyumu/${b.slug}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...TUM_CIFTLER.map(([a, b]) => ({ url: `${SITE_ADRES}/burc-uyumu/${ciftSlug(a, b)}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/en/zodiac-compatibility`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...SIGNS.map(s => ({ url: `${SITE_ADRES}/en/zodiac-compatibility/${s.slug}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...ALL_PAIRS.map(([a, b]) => ({ url: `${SITE_ADRES}/en/zodiac-compatibility/${pairSlug(a, b)}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/en/name-compatibility`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${SITE_ADRES}/isim-uyumu`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${SITE_ADRES}/tema-karti`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.8 },
    ...KARTLAR.map(k => ({ url: `${SITE_ADRES}/tema-karti/${k.slug}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/yil-karti`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_ADRES}/yasam-yolu-sayisi`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...SAYILAR.map(s => ({ url: `${SITE_ADRES}/yasam-yolu-sayisi/${s.slug}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/melek-sayilari`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...MELEK_SAYILARI.map(m => ({ url: `${SITE_ADRES}/melek-sayilari/${m.sayi}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/en/tarot-year-card`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_ADRES}/en/life-path-number`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...LIFE_PATHS.map(s => ({ url: `${SITE_ADRES}/en/life-path-number/${s.slug}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/en/angel-numbers`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...ANGEL_NUMBERS.map(m => ({ url: `${SITE_ADRES}/en/angel-numbers/${m.number}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${SITE_ADRES}/en/astrology`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_ADRES}/en/tarot-birth-card`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.8 },
    ...BIRTH_CARDS.map(c => ({ url: `${SITE_ADRES}/en/tarot-birth-card/${c.slug}`, lastModified: bugun, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...TEST_KATEGORILERI.map(k => ({ url: `${SITE_ADRES}${kategoriYolu(k)}`, lastModified: bugun, changeFrequency: 'weekly' as const, priority: 0.7 })),
    { url: `${SITE_ADRES}/gunun-tablosu`,  lastModified: bugun, changeFrequency: 'daily',  priority: 0.8 },
    { url: `${SITE_ADRES}/en`,             lastModified: bugun, changeFrequency: 'weekly', priority: 0.8, alternates: { languages: { tr: SITE_ADRES, en: `${SITE_ADRES}/en`, 'x-default': SITE_ADRES } } },
    { url: `${SITE_ADRES}/en/guess-the-painting`, lastModified: bugun, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_ADRES}/en/quizzes`,     lastModified: bugun, changeFrequency: 'weekly', priority: 0.6 },
  ]

  // categories tablosu okunamazsa (RLS) site haritası kategorisiz kalmasın.
  const VARSAYILAN_KATEGORILER = ['yasam', 'seyahat', 'sanat', 'sinema', 'rehber', 'kitap', 'dizi', 'astroloji']
  const kategoriSluglari = kategoriler.data?.length
    ? kategoriler.data.map(k => k.slug)
    : VARSAYILAN_KATEGORILER

  const kategoriSayfalari: MetadataRoute.Sitemap = kategoriSluglari.map(slug => ({
    url: `${SITE_ADRES}/${slug}`,
    lastModified: bugun,
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }))

  // Çeviri çiftlerini site haritasında da bildiriyoruz. Google hreflang'i
  // hem sayfadan hem buradan okuyunca eşleşmeyi daha hızlı kabul ediyor.
  const yaziSayfalari: MetadataRoute.Sitemap = (yazilar.data ?? []).map(y => {
    const alternatifler = dilAlternatifleri(y.slug)
    return {
      url: `${SITE_ADRES}/yazi/${y.slug}`,
      lastModified: new Date(y.updated_at ?? y.created_at ?? bugun),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      ...(alternatifler
        ? {
            alternates: {
              languages: Object.fromEntries(
                Object.entries(alternatifler).map(([k, v]) => [k, `${SITE_ADRES}${v}`]),
              ),
            },
          }
        : {}),
    }
  })

  // Aynı yazar birden çok yazıda geçiyor, tekilleştir.
  const yazarSluglari = new Set(
    (yazilar.data ?? [])
      .map(y => y.author_name)
      .filter((a): a is string => !!a)
      .map(authorSlug),
  )
  const yazarSayfalari: MetadataRoute.Sitemap = [...yazarSluglari].map(s => ({
    url: `${SITE_ADRES}/yazar/${s}`,
    lastModified: bugun,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }))

  const testSayfalari: MetadataRoute.Sitemap = (testler.data ?? []).map(t => ({
    url: `${SITE_ADRES}${testYolu(t.slug, t.lang === 'en' ? 'en' : 'tr')}`,
    lastModified: new Date(t.created_at ?? bugun),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...sabitler, ...kategoriSayfalari, ...yaziSayfalari, ...yazarSayfalari, ...testSayfalari]
}
