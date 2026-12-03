/*
  Teste özel giriş metni. Test sayfasının içerik bölümünün en üstünde,
  "Hangi sonuçlar çıkabilir" listesinden önce görünür.

  Neden: sonuç listesi ve SSS her testte aynı kalıpla üretiliyor. Google'da
  9-15. sıraya gelmiş testleri öne taşımak için sayfaya o konuya özgü,
  gerçekten bilgi veren bir paragraf gerekiyor. Veritabanında alan açmak
  yerine burada tutuluyor: az sayıda test için, kodla birlikte gözden geçirilir.

  Biçim: slug → { baslik, paragraflar }. Metinde HTML yok, düz paragraf.
  Dil, testin diliyle aynı olmalı (EN test → İngilizce metin).
*/

export type TestGiris = { baslik: string; paragraflar: string[] }

export const TEST_GIRIS: Record<string, TestGiris> = {
  'godly-parent-quiz-which-greek-god-is-your-parent': {
    baslik: 'What is a godly parent?',
    paragraflar: [
      'In Greek mythology a demigod is the child of a god and a mortal, and the "godly parent" is the immortal half of that family. Most of the great heroes were demigods: Heracles and Perseus were sons of Zeus, Achilles was the son of the sea nymph Thetis, Aeneas was the son of Aphrodite, and in some versions of the myth Theseus was the son of Poseidon.',
      'The phrase became famous through Rick Riordan\'s Percy Jackson books, where demigods spend their summers at Camp Half-Blood and wait to be "claimed" by their godly parent. Each Olympian has a cabin: Zeus has Cabin 1, Poseidon Cabin 3, Athena Cabin 6, Hermes Cabin 11, and Hades got his own, Cabin 13, at the end of The Last Olympian.',
      'This quiz matches your personality with the god whose myths fit you best. The results follow the ancient stories, not just the books: each one tells you what your parent rules, which heroes they fathered in myth and which cabin would be yours.',
    ],
  },
  'which-percy-jackson-character-are-you': {
    baslik: 'The characters and the myths behind them',
    paragraflar: [
      'Rick Riordan wrote the first Percy Jackson story for his son, and the five original books, from The Lightning Thief (2005) to The Last Olympian (2009), turned Greek mythology into a modern adventure set in New York and Camp Half-Blood.',
      'Almost every character is built on a myth. Percy is named after Perseus. Annabeth is a daughter of Athena, the goddess who guided Odysseus. Grover is a satyr, one of the nature spirits who followed Dionysus and Pan. Thalia is a daughter of Zeus, Nico a son of Hades, Luke a son of Hermes and Clarisse a daughter of Ares. Rachel, a mortal, ends up as the Oracle of Delphi, the role held in antiquity by the Pythia, Apollo\'s priestess.',
      'This quiz looks at how you handle friends, rules, fear and prophecy, and matches you with the character who reacts the same way. Each result also explains the myth behind the character.',
    ],
  },
  'percy-jackson-quiz-how-well-do-you-know-the-books': {
    baslik: 'About this Percy Jackson quiz',
    paragraflar: [
      'The questions cover the original series: The Lightning Thief, The Sea of Monsters, The Titan\'s Curse, The Battle of the Labyrinth and The Last Olympian. They start with the famous details, like Percy\'s sword, and get harder towards the end.',
      'After each answer you will see the Greek myth the books borrowed from: Chiron really did train Achilles, Jason really did sail for the Golden Fleece, and Daedalus really did build the Labyrinth for King Minos. Score 14 or more and you earn the top title.',
    ],
  },
}

export function testGirisi(slug: string): TestGiris | null {
  return TEST_GIRIS[slug] ?? null
}
