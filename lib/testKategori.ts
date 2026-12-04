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
  dil: 'tr' | 'en'
  tur: string                 // adres: /testler/<tur> (TR) ya da /en/quizzes/<tur> (EN)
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
    dil: 'tr',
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
    dil: 'tr',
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
    dil: 'tr',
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
    dil: 'tr',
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

  /* ---------- İngilizce: /en/quizzes/<tur> ---------- */
  {
    dil: 'en',
    tur: 'greek-mythology-quizzes',
    ad: 'Greek mythology quizzes',
    baslik: 'Greek Mythology Quizzes',
    metaBaslik: 'Greek Mythology Quizzes: Gods, Goddesses, Godly Parent',
    aciklama: 'Free Greek mythology quizzes: which Greek god or goddess are you, the godly parent quiz, Percy Jackson quizzes and a Greek mythology trivia quiz with the myths behind every answer.',
    giris: [
      'Which Greek god are you, which goddess, and who would your godly parent be? These quizzes match your personality with the gods of Olympus and the creatures of myth, and every result tells you the real story behind it: what the god ruled, which heroes they fathered and how artists have painted them.',
      'If you would rather test what you know, try the Greek mythology trivia quiz or the Percy Jackson quiz. Each answer comes with the ancient myth it is based on.',
    ],
    uygun: t => /greek|god|mytholog|creature|parent|percy|demigod|egyptian/.test(t.slug),
  },
  {
    dil: 'en',
    tur: 'character-quizzes',
    ad: 'Character quizzes',
    baslik: 'Which Character Are You? Book and Movie Character Quizzes',
    metaBaslik: 'Which Character Are You? Character Quizzes',
    aciklama: 'Which character are you? Free character quizzes from Harry Potter, The Lord of the Rings and Percy Jackson, including a Hogwarts house sorting quiz.',
    giris: [
      'Which Hogwarts house would the Sorting Hat choose for you? Are you a Frodo or an Aragorn, an Annabeth or a Percy? These character quizzes ask how you handle friends, fear and adventure, then match you with the character who reacts the same way.',
      'There are no right or wrong answers, and no spoilers. Each result explains the character and the story or myth behind them.',
    ],
    uygun: t => /character|hogwarts|sorting|percy|lord-of-the-rings/.test(t.slug),
  },
  {
    dil: 'en',
    tur: 'personality-quizzes',
    ad: 'Personality quizzes',
    baslik: 'Fun Personality Quizzes',
    metaBaslik: 'Fun Personality Quizzes: Aura, Aesthetic, Archetype',
    aciklama: 'Free fun personality quizzes: what color is your aura, what is my aesthetic, which of the 12 archetypes are you, your spirit animal, mental age and color season.',
    giris: [
      'What color is your aura? What is your aesthetic, your spirit animal or your mental age? These quick personality quizzes take two or three minutes each and give you a result worth sharing.',
      'They are made for fun rather than diagnosis, but some draw on real ideas: the archetype quiz uses Carl Jung\'s twelve archetypes, and the color season quiz follows the seasonal color analysis used by stylists.',
    ],
    uygun: t => t.type === 'kisilik' && !/greek|god|mytholog|parent|percy|egyptian|character|hogwarts|sorting|lord-of-the-rings/.test(t.slug),
  },
  {
    dil: 'en',
    tur: 'art-quizzes',
    ad: 'Art quizzes',
    baslik: 'Art Quizzes: Paintings, Symbols and Art History',
    metaBaslik: 'Art Quizzes: Art History, Famous Paintings, Art Terms',
    aciklama: 'Free art quizzes: which famous painting are you, which art movement, an art symbolism quiz and an art terms quiz on chiaroscuro, sfumato and more.',
    giris: [
      'Can you read a painting? These art quizzes test your eye for famous paintings, the symbols artists hid in them and the words art historians love, from chiaroscuro to sfumato.',
      'Prefer something lighter? Find out which famous painting or art movement matches your personality, or play our daily game, Guess the Painting.',
    ],
    uygun: t => /art-|painting|symbolism/.test(t.slug),
  },
]

export const testKategorisi = (tur: string, dil: 'tr' | 'en' = 'tr') => TEST_KATEGORILERI.find(k => k.tur === tur && k.dil === dil) ?? null
export const dilKategorileri = (dil: 'tr' | 'en') => TEST_KATEGORILERI.filter(k => k.dil === dil)
export const kategoriYolu = (k: TestKategori) => (k.dil === 'en' ? `/en/quizzes/${k.tur}` : `/testler/${k.tur}`)

/** Bir testin ait olduğu ilk kategori (test sayfasından "tümü" bağlantısı için). */
export function testinKategorisi(t: TestOzet & { lang?: string | null }): TestKategori | null {
  const dil = t.lang === 'en' ? 'en' : 'tr'
  return TEST_KATEGORILERI.find(k => k.dil === dil && k.uygun(t)) ?? null
}
