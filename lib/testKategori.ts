import { kume } from '@/lib/testVeri'

/*
  Türkçe test kategori sayfaları (/testler/<tur>).

  Neden: "karakter testi", "kişilik testi", "bilgi yarışması", "eğlenceli testler"
  gibi genel aramalar için tek bir sayfamız yoktu; yalnızca tek tek testler vardı.
  Bu sayfalar o aramaları hedefliyor ve aynı türdeki testleri birbirine bağlıyor.
  Mevcut test adreslerine dokunulmadı; yalnızca yeni sayfa ve yeni bağlantı eklendi.

  Bir test birden çok kategoride görünebilir (ör. bir dizi quiz'i hem dizi hem bilgi).
*/

type TestOzet = { slug: string; type: string; category: string | null }

export type TestKategori = {
  tur: string                 // adres: /testler/<tur>
  ad: string                  // kısa ad (menü, bağlantı)
  baslik: string              // H1
  metaBaslik: string          // <title>, 60 karakteri geçmesin
  aciklama: string            // meta description
  giris: string[]             // sayfanın üstündeki paragraflar
  uygun: (t: TestOzet) => boolean
}

const dizi = (t: TestOzet) => kume(t) === 'dizi-karakter' || /fanisin|quiz-diziyi|muzesi|dizi/.test(t.slug)

export const TEST_KATEGORILERI: TestKategori[] = [
  {
    tur: 'dizi-karakter-testleri',
    ad: 'Dizi ve karakter testleri',
    baslik: 'Dizi Karakter Testleri: Hangi Karaktersin?',
    metaBaslik: 'Dizi Karakter Testleri ve Dizi Quizleri',
    aciklama: 'Yerli ve yabancı dizilerden karakter testleri ve dizi quizleri: Kızılcık Şerbeti, Yalı Çapkını, Altı Üstü İstanbul, Friends, Harry Potter ve daha fazlası. Ücretsiz, üye olmadan.',
    giris: [
      'En sevdiğin dizide hangi karakter olurdun? Bu sayfada yerli ve yabancı dizilerin karakter testlerini ve dizinin ayrıntılarını ne kadar bildiğini ölçen quizleri bir arada bulabilirsin.',
      'Karakter testleri 8-12 soruluk kişilik testleri: doğru ya da yanlış cevap yok, verdiğin cevaplara göre sana en çok benzeyen karakter çıkıyor. Quizler ise puanlı; diziyi gerçekten izleyip izlemediğini ortaya çıkarıyor. Testlerde final bölümlerine dair spoiler vermemeye özen gösteriyoruz.',
    ],
    uygun: dizi,
  },
  {
    tur: 'sehir-testleri',
    ad: 'Şehir testleri',
    baslik: 'Şehir Testleri: Ne Kadar Memleketlisin?',
    metaBaslik: 'Şehir Testleri: Ne Kadar İzmirli, Bursalı, Ankaralısın?',
    aciklama: 'Ne kadar İzmirlisin, Ankaralısın, Bursalısın? Yemeklerinden semtlerine, şivesinden tarihine, Türkiye\'nin şehirlerini ne kadar tanıdığını ölçen testler.',
    giris: [
      'Bir şehirde doğmak başka, o şehri gerçekten tanımak başka. Bu testler her şehrin gündelik hayatından, yemeklerinden, semtlerinden ve tarihinden sorular soruyor: kumrunun nereden geldiğini, tahinli piyazın hangi şehre ait olduğunu, Palandöken\'i, Hevsel Bahçeleri\'ni bilip bilmediğini.',
      'Her test 10 soru ve puanlı. Sonucunu memleketli arkadaşlarınla paylaş, kim daha çok biliyor görelim. Listede şehrin yoksa yakında ekleriz.',
    ],
    uygun: t => kume(t) === 'sehir' || /sehirde|karadeniz/.test(t.slug),
  },
  {
    tur: 'kisilik-testleri',
    ad: 'Kişilik testleri',
    baslik: 'Kişilik Testleri: Kendini Biraz Daha Tanı',
    metaBaslik: 'Kişilik Testleri: Eğlenceli ve Ücretsiz',
    aciklama: 'Eğlenceli kişilik testleri: ruh hayvanın, zihinsel yaşın, sana uygun meslek, ruh eşin, hangi ressam ya da Yunan tanrısı olduğun. Ücretsiz, üye olmadan.',
    giris: [
      'Kişilik testleri kendine farklı bir açıdan bakmanın eğlenceli bir yolu. Buradaki testlerde doğru ya da yanlış cevap yok; verdiğin cevaplar seni bir sonuca yaklaştırıyor ve her sonuç biraz da seni anlatıyor.',
      'Testler bilimsel bir ölçüm değil, eğlence için hazırlandı. Yine de bazıları gerçek modellere dayanıyor: meslek testimiz, psikolog John Holland\'ın ilgi alanlarını altı tipe ayıran RIASEC modelinden yararlanıyor.',
    ],
    uygun: t => t.type === 'kisilik' && !dizi(t) && kume(t) !== 'sehir',
  },
  {
    tur: 'bilgi-yarismasi',
    ad: 'Bilgi yarışması ve quizler',
    baslik: 'Bilgi Yarışması ve Quizler',
    metaBaslik: 'Bilgi Yarışması Soruları ve Quizler: Genel Kültür, Futbol',
    aciklama: 'Bilgi yarışması soruları ve quizler: genel kültür, futbol, sanat, mitoloji, dizi ve kitap. Puanlı, kolaydan zora sıralı, her cevabın arkasında kısa bir açıklama var.',
    giris: [
      'Genel kültürüne güveniyor musun? Bu sayfada puanlı bilgi testlerimiz ve quizlerimiz var: genel kültürden futbola, sanattan mitolojiye, dizilerden kitaplara.',
      'Sorular kolaydan zora sıralanıyor ve her cevaptan sonra kısa bir açıklama çıkıyor; yanlış yapsan bile bir şey öğreniyorsun. Giriş yaparsan puanın şampiyonluk tablosuna da işleniyor.',
    ],
    uygun: t => t.type === 'bilgi' && kume(t) !== 'sehir',
  },
]

export const testKategorisi = (tur: string) => TEST_KATEGORILERI.find(k => k.tur === tur) ?? null

/** Bir testin ait olduğu ilk kategori (test sayfasından "tümü" bağlantısı için). */
export function testinKategorisi(t: TestOzet): TestKategori | null {
  // Dizi ve şehir daha özel; önce onlar
  return TEST_KATEGORILERI.find(k => k.uygun(t)) ?? null
}
