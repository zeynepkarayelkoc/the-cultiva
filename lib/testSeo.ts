/*
  Türkçe testlerin Google'da görünen başlığı (meta title).

  Neden: insanlar aynı şeyi hem "test" hem "quiz" diye arıyor. Keyword Planner'da
  "futbol quiz", "harry potter quiz", "friends quiz" gibi aramalar binlerce; Search
  Console'da da "altı üstü istanbul quiz" (7. sıra), "yaprak dökümü quiz" (10. sıra),
  "taşacak bu deniz quiz" (12. sıra) gibi sorgularla zaten görünüyoruz. Başlıkta
  "quiz" geçmediği için sıralamada geride kalıyoruz.

  Kural: bir dizinin hem bilgi hem kişilik testi varsa "Quiz" bilgi testine,
  "Karakter Testi" kişilik testine gider; ikisi aynı aramada yarışmasın. Yalnızca
  kişilik testi varsa "Quiz" ona gider. Sayfadaki H1 değişmiyor, yalnızca <title>.
  60 karakteri geçmesin (Google keser).
*/

export const TEST_SEO_BASLIK: Record<string, string> = {
  // Diziler: bilgi testi olanlar
  'alti-ustu-istanbul-testi-diziyi-ne-kadar-biliyorsun': 'Altı Üstü İstanbul Quiz: Diziyi Ne Kadar Biliyorsun?',
  'alti-ustu-istanbul-da-hangi-karaktersin': "Altı Üstü İstanbul'da Hangi Karaktersin? Karakter Testi",
  'ne-kadar-tasacak-bu-deniz-fanisin': 'Taşacak Bu Deniz Quiz: Ne Kadar Fanısın?',
  'hangi-tasacak-bu-deniz-karakterisin': 'Hangi Taşacak Bu Deniz Karakterisin? Karakter Testi',
  'ne-kadar-uzak-sehir-fanisin': 'Uzak Şehir Quiz: Ne Kadar Fanısın?',
  'hangi-uzak-sehir-karakterisin': 'Hangi Uzak Şehir Karakterisin? Karakter Testi',
  'ne-kadar-ask-i-memnu-fanisin': 'Aşk-ı Memnu Quiz: Ne Kadar Fanısın?',
  'ask-i-memnu-da-hangi-karaktersin': "Aşk-ı Memnu'da Hangi Karaktersin? Karakter Testi",
  'masumiyet-muzesi-ni-ne-kadar-hatirliyorsun': "Masumiyet Müzesi Quiz: Diziyi Ne Kadar Hatırlıyorsun?",

  // Diziler: yalnızca kişilik testi olanlar
  'yaprak-dokumu-nde-hangi-karaktersin': 'Hangi Yaprak Dökümü Karakterisin? Yaprak Dökümü Quiz',
  'hangi-kizilcik-serbeti-karakterisin': 'Hangi Kızılcık Şerbeti Karakterisin? Kızılcık Şerbeti Quiz',
  'hangi-yeralti-karakterisin': 'Hangi Yeraltı Karakterisin? Yeraltı Dizisi Quiz',
  'hangi-ezel-karakterisin': 'Hangi Ezel Karakterisin? Ezel Dizisi Quiz',
  'hangi-esref-ruya-karakterisin': 'Hangi Eşref Rüya Karakterisin? Eşref Rüya Quiz',
  'hangi-kardeslerim-karakterisin': 'Hangi Kardeşlerim Karakterisin? Kardeşlerim Quiz',
  'hangi-yali-capkini-karakterisin': 'Hangi Yalı Çapkını Karakterisin? Yalı Çapkını Quiz',
  'hangi-avrupa-yakasi-karakterisin': 'Hangi Avrupa Yakası Karakterisin? Avrupa Yakası Quiz',
  'hangi-muhtesem-yuzyil-karakterisin': 'Hangi Muhteşem Yüzyıl Karakterisin? Muhteşem Yüzyıl Quiz',
  'hangi-kurtlar-vadisi-karakterisin': 'Hangi Kurtlar Vadisi Karakterisin? Kurtlar Vadisi Quiz',
  'hangi-gilmore-girls-karakterisin': 'Hangi Gilmore Girls Karakterisin? Gilmore Girls Quiz',
  'hangi-friends-karakterisin': 'Hangi Friends Karakterisin? Friends Karakter Testi',
  'hangi-stranger-things-karakterisin': 'Hangi Stranger Things Karakterisin? Stranger Things Quiz',
  'hangi-dune-karakterisin': 'Hangi Dune Karakterisin? Dune Karakter Testi',
  'hangi-aile-arasinda-karakterisin': 'Hangi Aile Arasında Karakterisin? 2 Aile Arasında Testi',
  'hangi-harry-potter-karakterisin': 'Hangi Harry Potter Karakterisin? Karakter Testi',
  'hangi-harry-potter-binasindasin-secmen-sapka-testi': 'Hangi Harry Potter Binasındasın? Hogwarts Binası Testi',

  // Takımlar ("beşiktaş quiz" son dönemde sert yükselişte)
  'ne-kadar-besiktaslisin': 'Ne Kadar Beşiktaşlısın? Beşiktaş Quiz',
  'ne-kadar-fenerbahcelisin': 'Ne Kadar Fenerbahçelisin? Fenerbahçe Quiz',
  'ne-kadar-galatasaraylisin': 'Ne Kadar Galatasaraylısın? Galatasaray Quiz',

  // Genel kültür ve sanat
  'genel-kultur-testi-15-soruda-ne-kadar-bilgilisin': 'Genel Kültür Testi ve Quiz: 15 Soru, Cevaplı',
  'sanat-genel-kultur-testi-kac-tanesini-bilirsin': 'Sanat Quiz: Sanat Genel Kültür Testi',
  'unlu-tablolar-testi-kacini-gercekten-taniyorsun': 'Ünlü Tablolar Quiz: Kaçını Tanıyorsun?',
  '2026-yi-ne-kadar-hatirliyorsun': "2026 Quiz: Yılı Ne Kadar Hatırlıyorsun?",
  '90-lar-turkiye-sini-ne-kadar-hatirliyorsun': "90'lar Quiz: 90'lar Türkiye'sini Ne Kadar Hatırlıyorsun?",
  'mitolojik-yaratiklari-gercekten-taniyor-musun': 'Mitoloji Quiz: Mitolojik Yaratıkları Tanıyor musun?',
  'korku-sinemasinin-klasiklerini-ne-kadar-biliyorsun': 'Korku Filmleri Quiz: Klasikleri Ne Kadar Biliyorsun?',
}

export function testSeoBasligi(slug: string, varsayilan: string): string {
  return TEST_SEO_BASLIK[slug] ?? varsayilan
}
