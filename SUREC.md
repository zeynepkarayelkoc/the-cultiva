# The Cultiva: Süreç, Geçmiş ve Çalışma Yöntemi

Bu dosya yeni bir sohbete hızlı başlamak için. Teknik yapı ve dosya haritası için `PROJE.md`'ye bak; burada **ne yapıyoruz, neden, nasıl ve sırada ne var** yazıyor.

Son güncelleme: 2 Aralık 2026

---

## 1. Hedef

- **Google'dan daha fazla trafik.** Özellikle İngilizce, çünkü İngilizce (ABD) reklam geliri Türkçeden kat kat yüksek.
- **Gelir:** AdSense başvurusu yapıldı (inceleniyor). Trafik büyüyünce Mediavine Journey (aylık yaklaşık 1.000 oturumdan başladığı söyleniyor, teyit edilmeli), sonra Raptive (aylık 25.000 sayfa görüntüleme). Ayrıca müze bileti ve kitap satış ortaklığı (affiliate) fikri var.
- **Trafiğin neredeyse tamamı testlerden geliyor.** Türkçe yazılar şu an çok az arama trafiği alıyor. Strateji: testleri güçlendir, testler arası bağlantıyla gücü dağıt, yazıları da gerçekten ilk sayfaya çıkabilecek sorgulara yaz.

## 2. Çalışma kuralları (kullanıcının istekleri)

- Konuşma dili Türkçe. Kullanıcı: Zeynep (site sahibi).
- **Parola, token, kart bilgisi asla girilmez.** Giriş gerekirse kullanıcı yapar.
- **İçerik silinmez**, onay alınmadan hiçbir şey kaldırılmaz.
- Etnik kimlik testleri ("ne kadar Lazsın" gibi) yapılmaz; tartışma çıkarabilecek konulardan kaçınılır.
- Yazılar **profesyonel editör sesiyle** yazılır, yapay zekâ gibi durmamalı:
  - Girişte sahneyle ya da gerilimle başla, ısınma paragrafı yok.
  - Em dash (—) kullanma. Klişe yok ("başyapıt", "ölümsüz eser").
  - Olgu ile yorumu ayır, doğrulanamayan şeyi "rivayet" diye işaretle.
  - Her yazıda: temel bilgiler kutusu, h2 alt başlıklar, sonda "Sık sorulanlar" (h3 sorular).
  - Tarih, boyut, müze bilgilerini müzenin kendi sayfasından doğrula.
  - Görseller yalnızca Wikimedia Commons (kamu malı ya da CC). Telifli eserlerin (ör. Picasso, Guernica) görseli konmaz, müze sayfasına bağlantı verilir. Wikimedia thumb'larında 960px ve 1280px çalışıyor, 1000px çalışmıyor.
- İç bağlantılar **aynı dilde**: İngilizce yazı/test İngilizceye, Türkçe Türkçeye bağlanır. Diller arası tek bağ hreflang.
- `sanat-yazisi` skill'i "taslak kaydet" diyor ama kullanıcı yayına almayı istiyor; yazılar doğrudan yayınlanıyor.
- Kullanıcı kodu kendisi push ediyor. Değişiklikleri commit'le, "push etmen gerekiyor" de. (Push sonrası Vercel'de **the-cultiva-web** projesi deploy ediyor; thecultiva.com domain'i o projede.)

## 3. Hesaplar ve kimlikler

| Ne | Değer / Yer |
|---|---|
| Site | https://www.thecultiva.com (Next.js 16 + Supabase + Vercel) |
| Supabase projesi | ksprrlcgdiyrjovbgqda |
| Vercel | zeynepkarayelkocs-projects / **the-cultiva-web** (domain burada) |
| Search Console | `sc-domain:thecultiva.com` |
| AdSense | yayıncı kimliği `ca-pub-8048861879926764`, site doğrulandı, **inceleme istendi (1 Aralık 2026)**. Ödeme bilgisi kullanıcı tarafından eklenecek. Reklam birimleri (`components/AdBanner.tsx` → `REKLAM_SLOT`): Test Sonucu 8141983276, Test Sayfasi 6828901606, Yazi Ici 3955326258, Yazi Sonu 1120620212, Liste Arasi 2642244588. Otomatik reklamlar açık, yalnızca alt şerit (anchor); /gunun-tablosu hariç. GDPR mesajı taslak. Soru ekranlarında, giriş/panel ve Günün Tablosu'nda elle reklam yok. |
| Google Analytics 4 | Mülk "The Cultiva" (eski loveinartsz), ölçüm kimliği `G-P101RRVZ7Y`, akış https://www.thecultiva.com |
| Keyword Planner | Google Ads hesabı "Okullar Ne Zaman Açılacak" (942-947-3931, ocid=6581377672). Hacimler aralık olarak geliyor. |
| Üyelik e-postaları | Resend (bölge Tokyo) → Supabase SMTP entegrasyonu, gönderen `The Cultiva <merhaba@thecultiva.com>`. DNS (GoDaddy): resend._domainkey TXT, send + rsend CNAME. Kayıt doğrulama şablonu Türkçe ve `{{ .SiteURL }}/auth/callback?token_hash=…&type=email` bağlantılı (her cihazda çalışır). Supabase Site URL: https://www.thecultiva.com |
| İletişim e-postası | iletisim@thecultiva.com (sayfada yazıyor, kullanıcı henüz açmadı; değişirse `components/BilgiSayfasi.tsx`) |

## 4. Nasıl yapıyoruz (tarifler)

### Anahtar kelime araştırması
1. Keyword Planner → "Get search volume and forecasts" → aday sorguları virgülle yapıştır → konum (Türkiye ya da United States) ve dil ayarla. Sonuç tablosunu sayfadaki JS ile kazı.
2. Google sonuç sayfası (SERP) kontrolü: google.com sekmesinde `fetch('/search?hl=en&gl=us&q=...')` ile ilk 6-8 sonucun alan adlarına bak. **Hedef:** Vikipedi dışında Reddit, Quora, Medium, küçük bloglar, tablo satıcıları, uquiz gibi zayıf rakipler. BuzzFeed/Britannica/resmî site doluysa geç.
3. Search Console → Performans → Sorgular: 5-15. sıradaki, gösterimi yüksek sorgular "biraz iterek ilk sayfaya çıkar" fırsatları.

### Yazı yayınlamak
1. `scripts/<slug>.html` dosyasına içerik HTML'i (p, h2, h3, ul, img, a).
2. Bir Python/Node betiğiyle `{ yazilar: [{ slug, title, excerpt, meta_description, content, cover_url, category, read_time, published, author_name }] }` JSON'u üret.
3. thecultiva.com/admin açıkken sayfaya geçici `<input type=file>` ekle, Chrome eklentisinin dosya yükleme aracıyla JSON'u yükle, `POST /api/yazi-kaydet` (admin oturumu gerekir). Slug varsa günceller, yoksa ekler; önbelleği temizler.
4. İngilizce yazıysa slug'ı `lib/translations.ts`'e ekle (`TEKIL_INGILIZCE` ya da Türkçe karşılığıyla `CEVIRI_CIFTLERI`). Bu commit push edilmeden İngilizce yazı Türkçe arayüzle ve <html lang="tr"> ile görünür (Ahrefs lang uyuşmazlığı verir).
5. Canlıda kontrol, sonra Search Console'da dizine ekleme talebi.

### Test yayınlamak / güncellemek
- Testler `scripts/*.js` dosyalarında `K()` (kişilik) ve `S()` (bilgi) yardımcılarıyla yazılır. `node scripts/x.js` sonuç tiplerinin şıklarda dengeli dağıldığını kontrol eder ve JSON üretir.
- Yeni test: `POST /api/quiz-import` (`lang: 'en'` İngilizce için). Slug başlıktan üretilir, o yüzden **başlık aranan sorguyla başlasın** ("Hangi Friends Karakterisin?").
- Var olan test: `POST /api/quiz-replace` (`slug`, `title`, `description`, `questions`, `outcomes`). Adres, id ve çözülme sayısı korunur.
- Bilgi testlerinde doğru şık konumlarını karıştır (hep B olmasın).
- Doğrulama: testi tarayıcıda baştan sona oynayan JS (soru kartındaki butona tıkla, "Sonraki/Next"e bas, sonunda "SONUCUN"/"YOUR RESULT" metnini oku).

### Dizine ekleme
- Search Console → URL denetimi → "Dizine eklenmesini iste". **Günde yaklaşık 10 talep kotası var**; dolunca "Quota Exceeded" çıkar. Aynı sayfayı tekrar göndermek sırayı öne almaz.
- "Taranmış, şu an dizine eklenmemiş" bir hata değil, Google'ın kararı; "Düzeltmeyi doğrula" bu yüzden "başarısız" görünür. Çözüm içeriği güçlendirmek ve sayfaya iç bağlantı vermek.

## 5. Kronoloji (özet)

**Kasım 2026**
- Önbellek sorunu: yayınlanan yazı 404 kalıyordu → `/api/yenile`, panel kaydında otomatik temizleme.
- `posts.updated_at` düzgün çalışır hale getirildi (eski tetikleyici sahte tarihler üretiyordu, düzeltildi).
- İngilizce bölüm: `/en`, `/en/quizzes`, `/en/quiz/<slug>`, iki dilli test arayüzü, hreflang, yabancı ziyaretçiye "Read in English" şeridi. Türkçe listelerden İngilizce yazılar çıkarıldı.
- İngilizce rehber yazılar: Vanitas vs Memento Mori, Chiaroscuro vs Tenebrism, Persephone in Art, Sfumato vs Chiaroscuro, Mannerism vs Renaissance, Pomegranate Symbolism, Tortoise Trainer, Girl with a Pearl Earring, Birth of Venus.
- Türkçe yazılar: Çığlık, Mihrap, Öpücük, İnci Küpeli Kız, Venüs'ün Doğuşu.
- Eski şehir testleri yeni formata geçirildi (İzmir, İstanbul, Ankara…), Taşacak Bu Deniz, zihinsel yaş, hayvan, Harry Potter testleri.
- İngilizce testler: Mental Age, Art Symbolism, Art Terms, Which Art Movement; ardından 10'luk dalga (spirit animal, color personality, color season, Greek god, godly parent, mythical creature, fruit, dog breed, archetype, Greek mythology quiz) ve Hogwarts, Lord of the Rings.

**1-2 Aralık 2026**
- AdSense hazırlığı: yayıncı kodu, ads.txt, hakkında/iletişim/gizlilik (TR+EN) sayfaları, ortak alt bilgi. Site doğrulandı, inceleme istendi.
- Türkçe tablo yazıları (her biri TR'de aylık 10K-100K arama, rakip Vikipedi + tablo satıcıları): Guernica, Mona Lisa, Yıldızlı Gece, Son Akşam Yemeği (eski yazı baştan yazıldı).
- Türkçe testler: Ruh Eşi, Hangi Meslek Bana Uygun (RIASEC), Genel Kültür.
- Dizi testleri güçlendirildi (12 soru, tüm ana karakterler, sorguyla hizalı başlık): Yaprak Dökümü, Friends, Kurtlar Vadisi.
- İngilizce "meaning" yazıları (ABD 1K-10K) ve mitoloji (10K-100K): Mona Lisa, Guernica, The Last Supper, The Scream, The Kiss, The Starry Night (eski yazı yenilendi), Creation of Adam, Great Wave, Orpheus and Eurydice, Hades and Persephone. Türkçe karşılığı olanlar hreflang ile eşleşti.
- Kişilik testi sayfalarına "Testteki sorular" bölümü (Google'ın şablon sayfa izlenimini azaltmak için).
- Benzer testler: her testin altında aynı kümeden testler (şehir/takım/dizi-karakter/mitoloji/sanat) + en yeni 2 test; sonuç ekranında "Sıradaki test" düğmesi.
- İngilizce testler, 4. dalga (rakibi zayıf niş sorgular): Which Greek Goddess, Which Egyptian God, What Is My Aesthetic, What Color Is Your Aura, Which Famous Painting (`scripts/en-testler-4.js`). Not: "which art movement are you" testimiz birkaç günde Google'da 4. sıraya çıktı (Tate, BuzzFeed, Google Arts'tan sonra); sanat nişi işe yarıyor.
- Türkçe dizi testleri: Hangi Eşref Rüya Karakterisin, Hangi Kardeşlerim Karakterisin (`scripts/tr-dizi-testleri-aralik.js`). Seçim mantığı: Keyword Planner'da 100-1K, Google'da rakip yalnızca onedio + socialappbuilder/hangisen gibi zayıf test siteleri. 3 Aralık'ta eklenenler: Hangi Ezel / Yeraltı / Kızılcık Şerbeti Karakterisin (`scripts/tr-dizi-testleri-aralik-2.js`, `scripts/tr-kizilcik-serbeti.js`), üçü de 100-1K. Şehir testlerinin yeni adayları (Kayseri, Samsun, Hatay vb.) Keyword Planner'da 10-100'ün altında, öncelik değil. Sıradaki dizi adayları: Tuzlu Kahve (yükselişte, 10-100), Behzat Ç. ve Gibi (100-1K ama düşüşte).
- **Günün Tablosu** (`/gunun-tablosu`, `components/GununTablosu.tsx`, veri `lib/gununTablosu.ts`): Wordle tarzı günlük oyun, 45 kamu malı tablo, 1. gün 2 Aralık 2026. Listeye sadece SONA ekleme yapılır. Paylaşım kartları (`/og/...`), sayfalama (`/sayfa/N`, `/page/N`), şifremi unuttum (`/sifre-yenile`) aynı gün eklendi.
- Google Analytics 4 kuruldu (onay modu + olaylar: `quiz_start`, `quiz_complete`, `share`, `next_quiz_click`).

## 6. Durum (2 Aralık 2026)

- Search Console: son 28 günde ~520 tıklama, günlük 40-50 tıklamaya çıktı. Ortalama sıra ~7.
- Dizinde ~454 sayfa; 85 "taranmış, dizine eklenmemiş" (çoğu eski yazılar + 27 Kasım'da eklenen İngilizce testler), 108 "keşfedilmiş, dizine eklenmemiş".
- Güçlü sorgular: "hangi altı üstü istanbul karakterisin", "ne kadar izmirlisin testi", "ne kadar bursalısın", "ne kadar ankaralısın", "hangi taşacak bu deniz karakterisin".

## 7. Sırada ne var

**Dizine ekleme kuyruğu** (günde ~10, kota yüzünden bekliyor):
0. **Sıradaki (5 Aralık'ta kota doluydu, site haritası yeniden gönderildi):** /tema-karti (akım, acil), /yil-karti (Aralık, acil), /en/tarot-birth-card, /yasam-yolu-sayisi, /melek-sayilari, /melek-sayilari/1111, /test/hangi-aile-arasinda-karakterisin (2 Aile Arasında 4 Aralık'ta vizyonda, acil), /test/hangi-dune-karakterisin, /en/quiz/which-dune-character-are-you, /yazi/alti-ustu-istanbul-oyunculari-ve-karakterleri, /yazi/kizilcik-serbeti-oyunculari-ve-karakterleri, /yazi/koc-burcu-ozellikleri (ve diğer 11 burç), /burc-uyumu, /isim-uyumu, /en/zodiac-compatibility, /en/name-compatibility, /testler/dizi-karakter-testleri, /testler/bilgi-yarismasi, /testler/kisilik-testleri, /testler/sehir-testleri, /en/quizzes/greek-mythology-quizzes, /en/quizzes/personality-quizzes. Kota 24 saatte bir açılıyor, saat olarak son taleplerden sonra.
1. orpheus-and-eurydice, hades-and-persephone, the-scream-meaning, the-kiss-klimt-meaning, mona-lisa-meaning
2. what-animal-am-i, color-season, color-personality (yeni "sorular" bölümüyle tekrar)
3. the-creation-of-adam-meaning, the-great-wave-meaning
4. guernica-meaning, the-last-supper-meaning, Hogwarts, Lord of the Rings, Greek Mythology Quiz, what fruit / dog breed / archetype, 3 güncellenen dizi testi

**4 Aralık'ta dizine ekleme istendi:** Futbol Quiz, Harry Potter Quiz, Friends Quiz (scripts/tr-quizler-aralik.js), Kızılcık Şerbeti, Yeraltı, Ezel, Hogwarts binası, Stranger Things, godly parent, Percy Jackson karakter ve bilgi testleri, /en/guess-the-painting.

**Türkçe test adayları (Keyword Planner, 4 Aralık):** 1K-10K: Game of Thrones karakter (rakip onedio), Disney prensesi (onedio), BTS üyesi, bağlanma stili (-%90). 100-1K: anime/Naruto/One Piece, Squid Game, Wednesday, How I Met Your Mother, Arka Sokaklar, Yalan Dünya, Marvel, çizgi film karakteri, hangi çiçeksin, sevgi dili, bayrak/başkentler/Türkiye haritası testi, şarkı tahmin. Yapıldı: Hogwarts binası, Stranger Things.

**"Quiz" kelimesiyle aramalar (Keyword Planner, 4 Aralık):** "quiz" diye arayan bilgi testi istiyor; başlıkta "Quiz" geçmeli. futbol quiz 10K-100K (+%900, Türkçe rakip yok denecek kadar az); harry potter quiz, friends quiz (+%900), one piece quiz, müzik quiz 1K-10K; bilgi yarışması soruları, genel kültür soruları ve cevapları, tarih soruları, coğrafya soruları, mantık soruları, kim milyoner olmak ister soruları 1K-10K; bilmeceler ve cevapları, zeka soruları 10K-100K (liste yazısı biçimi, rakip gazeteler). 100-1K: kpop/bts/anime/naruto/marvel/stranger things/bayrak/tarih/rap/takım/minecraft/pokemon/brawl stars/valorant/futbolcu/şarkı quiz.

**İçerik adayları (araştırması yapıldı):**
- TR yazılar: Zeus, Hades, Afrodit, Prometheus, Sisifos (mitoloji); "sürrealizm nedir", "kübizm nedir", "pop art nedir". Rakipler zayıf (Vikipedi + oggusto + tablo siteleri).
- TR testler: "aşk testi" (10K-100K, rakipler uygulamalar), Kızılcık Şerbeti karakter testi (karakter bilgisi doğrulanmalı), GoT, Disney prensesi, Stranger Things.
- EN: "what is impasto / triptych / mannerism" (Tate/MoMA dolu, zor); Narcissus myth, Prometheus myth (10K-100K).

**Dizi ve astroloji yazıları (ana sayfada gizli):** `dizi` ve `astroloji` kategorileri (Supabase categories tablosunda da var). app/page.tsx'te `ANASAYFADA_GIZLI` ile slider, liste ve kategori bloklarından çıkarılıyor; menüde yok. Yazılar: Altı Üstü İstanbul oyuncuları (scripts/alti-ustu-istanbul-oyunculari.html), Kızılcık Şerbeti oyuncuları (scripts/kizilcik-serbeti-oyunculari.html), 12 burç özellikleri (scripts/burc-ozellikleri.py). Kaynak: televizyongazetesi.com kadro/karakter sayfaları, Vikipedi. Yazı sonunda başlığı eşleşen test varsa "Testi çöz" kutusu (lib/testVeri.ts yaziIcinTestler). Hedef: dizi oyuncuları aramaları 100K-1M, burç özellikleri 10K-100K.

**Burç ve isim uyumu:** EN: `/en/zodiac-compatibility` (+12 burç, 78 çift, aynı puanlar, metin `lib/zodiac.ts`), `/en/name-compatibility`; TR-EN hreflang ve Navbar dil düğmesi eşleşiyor. TR: `/burc-uyumu` (hesaplayıcı), `/burc-uyumu/<a>-<b>` (78 çift, ters sıra kalıcı adrese yönlenir), `/burc-uyumu/<burç>` (12 burç), `/isim-uyumu`. Veri ve metin üretimi `lib/burclar.ts` (açı + element + nitelik + burcun aşktaki hâli), isim hesabı `components/IsimUyumu.tsx` (isimlerden sabit puan, sıra fark etmez, hiçbir yere gönderilmez). Keyword Planner: burç uyumu hesaplama 1K-10K, her çift 100-1K; isim uyumu testi 100-1K (+%900).

**Tema kartı (5 Aralık 2026):** Sosyal medyada yükselen "tema kartın ne / ilişki tema kartı nasıl bulunur" akımı. `/tema-karti` (kişisel + ilişki hesaplayıcı, nasıl hesaplanır, SSS + FAQPage şeması) ve `/tema-karti/<no>-<kart>` (22 Büyük Arkana, başlık "Tema Kartı 10: Kader Çarkı Kartı Ne Demek?" çünkü arama "tema kartı 10 ne demek" biçiminde). Veri ve hesap `lib/temaKarti.ts` (bütün rakamlar toplanır, >22 ise yeniden, 22 = Joker; Rider-Waite sırası), bileşen `components/TemaKartiHesaplayici.tsx`. Görseller Commons RWS 1909 (kamu malı). Rakip: farkindalikrehberi.com (25 Ekim 2026 yazısı). EN karşılığı: `/en/tarot-birth-card` (+ ruh kartı / soul card) ve `/en/tarot-birth-card/<the-fool...>`, metinler `lib/tarotBirthCard.ts`, bileşen `components/BirthCardCalculator.tsx`; TR-EN hreflang ve Navbar dil düğmesi eşleşiyor. Sonraki aday: "hangi tarot kartısın" kişilik testi.

**Yıl kartı, yaşam yolu sayısı, melek sayıları (5 Aralık 2026, TR):** `/yil-karti` (Greer: ay + gün + yıl, 2026/2027/2028; her kartın yıl anlamı `/tema-karti/<kart>#yil-karti`, metin `lib/yilKarti.ts`), `/yasam-yolu-sayisi` + 12 sayı sayfası (gün/ay/yıl ayrı indirgenir, 11/22/33 korunur; `lib/yasamYolu.ts`), `/melek-sayilari` + 14 sayı sayfası (000-999, 1010, 1111, 1212, 1234; `lib/melekSayilari.ts`). Hepsinde FAQPage şeması, birbirine ve tema kartına bağlantı. Görünürlük: menüde "astroloji" (TR) ve "astrology" (EN); /astroloji kategori sayfasının üstünde araç kartları, /en/astrology hub, /testler'de araç bağlantıları. Araç listesi tek yerde: `components/AstrolojiAraclari.tsx` (yeni araç buraya eklenir). Burç yazıları ana sayfada hâlâ gizli. EN karşılıkları (5 Aralık): /en/tarot-year-card (+ her birth card sayfasında #year-card), /en/life-path-number + 12, /en/angel-numbers + 14 (metinler lib/tarotYearCard.ts, lib/lifePath.ts, lib/angelNumbers.ts; hesap TR ile ortak), hepsi hreflang ve Navbar ile eşli; /en ana sayfasında araç bölümü. Sırada: Çin burcu (Ocak, Çin yeni yılı 6 Şubat 2027), EN karşılıkları.

**Test kategori sayfaları:** EN: `/en/quizzes/greek-mythology-quizzes`, `/character-quizzes`, `/personality-quizzes`, `/art-quizzes` (ortak bileşen `components/TestKategoriSayfasi.tsx`). TR: `/testler/dizi-karakter-testleri`, `/testler/sehir-testleri`, `/testler/kisilik-testleri`, `/testler/bilgi-yarismasi`. Tanımlar ve hangi testin hangi sayfaya düştüğü `lib/testKategori.ts`'te (slug kümesine göre, yeni test otomatik katılır). /testler sayfasından, her Türkçe test sayfasından ve site haritasından bağlantı var. Hedef: "karakter testi", "kişilik testi", "bilgi yarışması" gibi genel aramalar.

**Test başlıklarında "quiz":** `lib/testSeo.ts` Türkçe testlerin <title>'ını değiştirir (H1 aynı). Bir dizinin hem bilgi hem kişilik testi varsa "Quiz" bilgi testine, "Karakter Testi" kişilik testine. Yeni test eklenince buraya da eklenebilir. Quizler 12 soru (kullanıcı tercihi: 20 yorar).

**Teste özel giriş metni:** `lib/testGiris.ts` (slug → başlık + paragraflar). İlk üçü godly parent ve iki Percy Jackson testi. Sıralamaya giren ama 9-15. sırada kalan testlere aynı şekilde eklenebilir.

**Guess the Painting (EN Günün Tablosu):** `/en/guess-the-painting`, aynı tablo ve gün numarası, `components/GununTablosu.tsx` `dil="en"` ile. hreflang iki sayfa arasında. AdSense'te otomatik reklam hariç tutulanlara bu adres de eklenmeli.

**Eski yazıları yenileme (5 Aralık başladı):** Search Console'da 4-20. sırada gösterim alan eski yazılar editör gözüyle yeniden yazılıyor: slug ve yazar korunur, başlık/meta sorguya göre, "Kısaca" bilgi kutusu, soru biçiminde H2'ler, olgular doğrulanır, SSS, Commons görselleri (loveinartsz.com görselleri çıkarılır), aynı dilde iç bağlantı, yanlış kategori (seyahat) düzeltilir. Dosyalar `scripts/yenileme/`, yükleme `/api/yazi-kaydet` (yalnızca gönderilen alanları günceller). Tam yedek: `/api/yazi-yedek` (admin GET), 5 Aralık yedeği Downloads'a indirildi (`the-cultiva-yazilar-yedek-2026-12-05.json`, 552 yazı) → `yedekler/` klasörüne taşınmalı.
- Yapıldı (yenileme-1.json): john-bergerin-aklindan-cikmayan-turk-tablosu (Ormanda Oduncu), rodinin-opucuk-heykeli (tarih hataları düzeltildi, kategori sanat), uzun-boyunlu-meryem.
- Yapıldı (yenileme-2/3.json): bellininin-idealindeki-fatih-portresi-nasil-olustu (yanlış "Georgio Bellini", "Bellini Fatih'i görmedi" iddiası düzeltildi), mitolojinin-tablosu-cocuklarini-yiyen-saturn (kategori sanat), rokoko-ressamlari (kategori sanat; Rokoko olmayan çağdaşlar ayrı başlıkta), moonlight-sonatanin-hikayesi (baştan). Karun Hazinesi ve Mihri Müşfik zaten iyi durumdaydı: yalnızca Kısaca kutusu, SSS ve meta eklendi. chiaroscuro-vs-tenebrism zaten yenilenmişti, dokunulmadı.
- 10 yazının hepsi dizine ekleme kuyruğunda. Sonraki tur: Search Console'da 4-20. sıradaki diğer eski yazılar.

**Reklam engelleyici ricası:** `components/ReklamEngeliNotu.tsx`, `AKTIF = false`. AdSense onaylanıp reklamlar çıkınca true yap. İçeriği kilitlemez, kapatılınca 7 gün görünmez.

**Diğer:**
- AdSense onaylanınca: "The Cultiva GDPR" onay mesajını (Gizlilik ve mesajlaşma → Avrupa yönetmelikleri, şu an **taslak**) yayınla. Reklam birimleri ve otomatik reklamlar hazır (bkz. 3. bölüm).
- Eski 75 dizine girmeyen yazı için öneri listesi: güçlendir / birleştir / noindex (silme yok, onaysız hiçbir şey yok).
- Her teste özel 3-4 cümlelik giriş paragrafı (şablon izlenimini daha da azaltır).
- Bir hafta sonra GA'da: hangi test en çok bitiriliyor, yarıda bırakma, "Sıradaki test" tıklanma oranı.
- 2-3 hafta sonra Search Console'da yeni yazı ve testlerin sıralamalarına bak.
- Önerildi, kurulmadı: her pazartesi Search Console özet raporu ve dizine ekleme kuyruğunu gönderen zamanlanmış görev.
- 404 veren iki eski adres (`/yazi/27-kulubu`, `/yazi/bir-dususun-anatomisi-gercegin-belirsizligi`) için yönlendirme önerildi, yapılmadı.
