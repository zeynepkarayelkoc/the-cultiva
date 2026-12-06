# The Cultiva - Proje Dökümanı

**Site:** yaşam, sanat ve seyahat üzerine kişisel dergi
**Stack:** Next.js 16 (App Router) + Supabase + Vercel
**GitHub:** https://github.com/zeynepkarayelkoc/the-cultiva
**Canlı site:** https://www.thecultiva.com (Vercel projesi: `the-cultiva-web`)

> Bu dosya projenin haritasıdır. Bir hata ararken ya da yeni özellik eklerken
> önce buraya bak, ilgili dosyayı buradan bulup doğrudan oraya git.

---

## Projenin amacı

Kapanmış WordPress sitesi `loveinartsz.com`'un 510 yazısını taşımak ve üzerine
kendi kendine yeten bir yayın platformu kurmak. Hedef, siteyi geliştirici
yardımı olmadan yönetebilmek: yazı yazmak, yazar ve kategori eklemek, site
kimliğini değiştirmek ve test yayınlamak panelden yapılır.

---

## Sayfalar

### Okuyucu tarafı

| Sayfa | URL | Açıklama |
|-------|-----|----------|
| Ana sayfa | `/` | Hero kaydırıcı (öne çıkan yazılar), kategori sütunları, son yazılar |
| Kategori | `/yasam` `/sanat` `/seyahat` `/sinema` `/kitap` `/rehber` | Kategoriye göre yazı listesi |
| Yazı | `/yazi/[slug]` | Yazı detayı, kapak, yazar linki, reklam alanı |
| Yazar | `/yazar/[ad]` | Bir yazarın tüm yazıları |
| Testler | `/testler` | Yayındaki testlerin listesi |
| Test | `/test/[slug]` | Test çözme ekranı (bilgi ve kişilik) |
| Şampiyonluk | `/testler/siralama` | Toplam puana göre kullanıcı sıralaması |
| Giriş | `/giris` | Okuyucu girişi (Supabase Auth) |
| Üye paneli | `/panel` | Kaydedilen yazılar + test karnesi (korumalı) |

### Yönetim paneli

Tümü `/admin` altında, açık temalı ve sol menülü. Menü `components/AdminShell.tsx`'te tanımlı.

| Sayfa | URL | Açıklama |
|-------|-----|----------|
| Yazılar | `/admin` | Liste, filtreler (yazar/kategori/durum/arama), toplu işlem, sayfalama |
| Yeni yazı | `/admin/yazi/yeni` | Zengin metin editörü, auto-save, SEO, zamanlama, AI asistan |
| Yazı düzenle | `/admin/yazi/[id]` | Aynı editör, mevcut yazı üzerinde |
| Yazarlar | `/admin/yazarlar` | Yazar ekle/düzenle, ad değişince yazılar da güncellenir |
| Kategoriler | `/admin/kategoriler` | Kategori ekle/sil/yeniden adlandır |
| Testler | `/admin/testler` | Test listesi ve yeni test oluşturma |
| Test düzenle | `/admin/test/[id]` | Soru, şık, görsel, sonuç rozetleri; yazıdan AI ile soru üretme |
| Ana sayfa | `/admin/anasayfa` | Kaydırıcıda hangi yazılar çıksın, geçiş süresi |
| Ayarlar | `/admin/ayarlar` | Site başlığı, meta açıklama, site ikonu, hesap |
| Admin giriş | `/admin/giris` | Ayrı giriş sayfası |

---

## Dosya haritası

```
the-cultiva/
├── app/
│   ├── (tr)/, (en)/                  # İki kök düzen: (tr) <html lang="tr">, (en) <html lang="en"> (/en/... + en-yazi/)
│   ├── global-not-found.tsx          # Eşleşmeyen adreslerin 404 sayfası (iki kök düzen olduğu için)
│   ├── page.tsx                      # Ana sayfa
│   ├── globals.css                   # CSS değişkenleri, animasyonlar, .post-content stilleri
│   ├── favicon.ico                   # Logodan üretilmiş site ikonu (RGBA olmalı!)
│   ├── [kategori]/page.tsx           # Kategori listesi
│   ├── yazi/[slug]/page.tsx          # Yazı detayı
│   ├── yazar/[ad]/page.tsx           # Yazar sayfası
│   ├── testler/page.tsx              # Test listesi
│   ├── testler/siralama/page.tsx     # Şampiyonluk tablosu
│   ├── test/[slug]/page.tsx          # Test çözme (QuizPlayer'ı sarar)
│   ├── panel/page.tsx                # Üye paneli + test karnesi
│   ├── giris/page.tsx
│   ├── hakkinda/, iletisim/, gizlilik/  # AdSense için zorunlu sayfalar (Aralık 2026)
│   ├── en/page.tsx                   # İngilizce ana sayfa
│   ├── en/quizzes/page.tsx           # İngilizce test listesi
│   ├── en/quiz/[slug]/page.tsx       # İngilizce test sayfası
│   ├── en/privacy/page.tsx           # İngilizce gizlilik politikası
│   ├── sitemap.ts, robots.ts
│   ├── admin/…                       # Yukarıdaki tabloya bak
│   └── api/
│       ├── ai-assist/route.ts        # Yazı editörü AI yardımı (düzelt/özet/başlık)
│       ├── quiz-generate/route.ts    # Bir yazıdan taslak test soruları üretir
│       ├── quiz-import/route.ts      # Hazır testi tek istekte yükler (lang: tr|en)
│       ├── quiz-replace/route.ts     # Var olan testin sorularını/sonuçlarını adresi koruyarak değiştirir
│       ├── yazi-kaydet/route.ts      # Yazıyı slug'a göre ekler/günceller (JSON'dan toplu yayın)
│       ├── yenile/route.ts           # Verilen yolların önbelleğini temizler (revalidatePath)
│       ├── test-cozuldu/route.ts     # Çözülme sayacı
│       ├── post-seo/route.ts
│       └── publish-scheduled/route.ts# Zamanlanmış yazıları yayına alır (Vercel Cron)
├── components/
│   ├── AdminShell.tsx                # Panel kabuğu + sol menü  ← menüye madde eklemek için burası
│   ├── AdminPanelClient.tsx          # Yazılar listesi
│   ├── YazarlarClient.tsx            # Yazar yönetimi
│   ├── KategorilerClient.tsx         # Kategori yönetimi
│   ├── TestlerClient.tsx             # Test listesi
│   ├── TestEditor.tsx                # Test editörü (soru/şık/görsel/sonuç)
│   ├── RichEditor.tsx                # Yazı içeriği editörü (iki yazı sayfası da bunu kullanır)
│   ├── AyarlarClient.tsx             # Site kimliği ayarları
│   ├── QuizPlayer.tsx                # Test çözme akışı (istemci); sonuçta "Sıradaki test", GA olayları
│   ├── TestSayfaIcerik.tsx           # Test sayfasının alt içeriği: sonuçlar, sorular, SSS, benzer testler
│   ├── Navbar.tsx                    # Site üst menüsü (dili yoldan çıkarır)
│   ├── SiteChrome.tsx                # /admin altında Navbar'ı gizler, dil öneri şeridi
│   ├── SiteFooter.tsx                # Ortak alt bilgi (hakkında/iletişim/gizlilik), dile göre
│   ├── BilgiSayfasi.tsx              # Düz metin sayfa kalıbı + ILETISIM_EPOSTA sabiti
│   ├── KokDuzen.tsx                  # Ortak <html> kabuğu + kokMetadata(dil); iki kök düzen bunu kullanır
│   ├── YaziSayfasi.tsx               # Yazı sayfası gövdesi (TR ve EN yazı rotaları ortak)
│   ├── DilOnerisi.tsx                # Yabancı ziyaretçiye "Read in English" şeridi
│   ├── EnKartlar.tsx                 # /en sayfalarındaki kartlar
│   ├── HeroSlider.tsx                # Ana sayfa kaydırıcı
│   ├── AdBanner.tsx                  # AdSense alanı
│   └── WelcomeScreen.tsx             # Açılış ekranı
├── lib/
│   ├── supabase/{client,server}.ts   # Supabase istemcileri (tarayıcı / oturumlu sunucu)
│   ├── supabase/public.ts            # Çerezsiz + önbellekli okuma istemcisi ← okuyucu sayfaları
│   ├── seo.ts                        # Sayfa metadata'sı, canonical, JSON-LD şemaları
│   ├── translations.ts               # TR/EN çeviri çiftleri, TEKIL_INGILIZCE, hreflang, yolDili
│   ├── i18n.ts                       # Arayüz metinleri (tr/en), testYolu
│   ├── testVeri.ts                   # Test okuma; digerTestleriGetir = benzer test kümeleri
│   ├── olcum.ts                      # GA4 olay yardımcısı olay()
│   ├── adminTheme.ts                 # Panelin açık tema paleti ve ortak stiller
│   ├── quiz.ts                       # Test tipleri, puanlama, sonuç seçimi
│   ├── coverUrl.ts                   # Kapak görseli çözümü + kategori yedeği
│   ├── cleanContent.ts               # WordPress içeriğindeki kırık görselleri temizler
│   ├── siteSettings.ts               # Panelden yönetilen site ayarları
│   ├── upload.ts                     # Görsel yükleme sınırı (5 MB) ve kontrolü
│   └── authorSlug.ts                 # TR karakterli metni URL slug'ına çevirir
├── scripts/                          # Yazı HTML'leri ve test üreten JS'ler (bkz. SUREC.md)
├── public/ads.txt                    # AdSense
├── vercel.json                       # Cron: her sabah 09:00 zamanlanmış yayın
└── .env.local                        # Supabase URL + anon key (git'e gitmez)
```

---

## Supabase

**Proje:** the-cultiva
**URL:** https://ksprrlcgdiyrjovbgqda.supabase.co

### Tablolar

| Tablo | Ne işe yarar |
|-------|--------------|
| `posts` | Yazılar (510 kayıt) |
| `profiles` | Kullanıcı hesapları, `role` alanı `admin` olabilir |
| `saved_posts` | Kullanıcının kaydettiği yazılar |
| `categories` | Kategoriler; `posts.category` buraya yabancı anahtarla bağlı |
| `authors` | Yazarlar (52 kayıt); ad, e-posta, biyografi, foto |
| `site_settings` | Anahtar/değer site ayarları (başlık, açıklama, ikon, kaydırıcı hızı) |
| `quizzes` | Testler |
| `quiz_questions` | Test soruları |
| `quiz_options` | Soru şıkları (`is_correct` ya da `outcome_key`) |
| `quiz_outcomes` | Sonuç rozetleri / kişilik tipleri |
| `quiz_attempts` | Çözüm kayıtları; şampiyonluk tablosu buradan hesaplanır |

`posts` ana kolonları: `title, slug, content, excerpt, cover_url, category,
published, read_time, author_name, meta_title, meta_description, scheduled_at,
featured, featured_order, created_at`

### Güvenlik (RLS)

Tüm tablolarda satır güvenliği **açık**. Genel kural:

- **Okuma:** yayındaki içerik herkese açık, taslaklar sadece admine
- **Yazma:** yalnızca `profiles.role = 'admin'` olan oturumlar
- `quiz_attempts`: okuma herkese açık (sıralama için), ekleme sadece kendi adına

> Not: `posts` tablosunda RLS bir dönem kapalıydı; politikalar yazılmış ama
> etkinleştirilmemişti. Yani anon anahtarla tüm yazılar düzenlenebiliyordu.
> Açıldı ve doğrulandı. Yeni tablo eklerken RLS'i açmayı unutma.

### Storage

- Bucket: `images`, herkese açık okuma
- Dosya sınırı: **5 MB**, sadece görsel MIME tipleri
- Klasörler: `covers/` (yazı kapakları), `content/` (yazı içi), `quiz/<test-id>/`, `site/` (favicon)

---

## Test modülü

İki tip test var:

- **Bilgi testi** (`type: 'bilgi'`): doğru cevabı olan sorular. Puan = her doğru 100 +
  soru başına 24 saniyeden hızlı çözülen her saniye için 2 puan bonus.
  Sonuçlar `quiz_outcomes.min_correct` eşiklerine göre rozet verir.
- **Kişilik testi** (`type: 'kisilik'`): "Hangi Friends karakterisin" formatı. Doğru
  cevap yok, her şık bir `outcome_key` gösterir ve en çok işaretlenen tip sonuç olur.
  Sonuç ekranında "Sonucu paylaş" düğmesi vardır: cihaz destekliyorsa sistem paylaşım
  penceresini açar, desteklemiyorsa bağlantıyı panoya kopyalar. Deneme `score: 0` ile
  kaydedilir, yani profilde görünür ama şampiyonluk tablosunu kirletmez.

Giriş yapmadan da çözülür; puanın kaydedilmesi ve sıralamaya girmek için giriş gerekir.

Kişilik testi yazarken dikkat: her sorunun **her** şıkkına `outcome_key` verilmeli ve
her soruda 4 tipin dördü de birer kez temsil edilmeli, yoksa bazı tipler matematiksel
olarak dezavantajlı kalır.

**Bilinen sınır:** Puanlama tarayıcıda hesaplanır, teknik bilgisi olan biri sahte
puan gönderebilir. Eğlence amaçlı bir özellik için kabul edilebilir; sıralama
ciddileşirse puanlama sunucuya taşınmalı.

### generate-test skill

Konu başlığından test üretip siteye yükler. Önce **test tipi** sorulur (puanlı bilgi
testi mi, "sen kimsin" kişilik testi mi), sonra soru sayısı (varsayılan 10). Bilgi
testinde ayrıca **zorluk** (kolay / orta / zor / imkansız) ve ton sorulur; zorluk
hem soruların bilinirliğini hem de rozet eşiklerini belirler. Kişilik testinde
zorluk sorulmaz, onun yerine tip ekseni seçilir. Ardından `POST /api/quiz-import`
ile tek istekte kaydedilir. Uç nokta doğrulama yapar ve
hata durumunda yarım kayıt bırakmaz. İstek kullanıcının giriş yapmış tarayıcı
sekmesinden gider (oturum çerezi gerekir).

---

## Dış servisler ve ortam değişkenleri

Vercel → Settings → Environment Variables:

| Değişken | Ne için |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase adresi |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Tarayıcı istemcisi |
| `SUPABASE_SERVICE_ROLE_KEY` | Zamanlanmış yayın görevi (RLS'i atlar) |
| `ANTHROPIC_API_KEY` | AI yazı asistanı ve test sorusu üretimi |

`NEXT_PUBLIC_` ile başlayanlar derleme sırasında koda gömülür; değiştirince
yeniden deploy gerekir.

**Vercel Hobby planı sınırları:** günde tek cron görevi (bu yüzden zamanlanmış
yayın 09:00'da bir kez çalışır), dosya yükleme 50 MB (biz 5 MB'a çektik).

---

## Tasarım

- **Site paleti:** krem zemin `#f5f0e8`, metin `#2a1f18`, terra `#b5734a`, şarap `#8b2635`
- **Panel paleti:** `lib/adminTheme.ts` içinde; beyaz zemin, açık gri sol menü
- **Yazı tipleri:** Playfair Display (başlıklar), Open Sans (gövde)
- **Yazım kuralı:** metinlerde em dash (—) kullanılmaz, virgül veya kısa tire tercih edilir

---

## Bilinmesi gereken tuhaflıklar

Bunlar geçmişte zaman kaybettiren, tekrar karşılaşılabilecek konular:

1. **Eski görseller kırık.** `loveinartsz.com` kapalı. 510 yazının 445'inin
   `cover_url`'ü oraya işaret ediyor. `lib/coverUrl.ts` bu durumda kategoriye
   uygun bir yedek görsel döndürür. Yazı içindeki kırık görselleri de
   `lib/cleanContent.ts` temizler.

2. **Vercel cron ve Hobby planı.** `vercel.json`'a günde birden fazla çalışan bir
   cron yazarsan Vercel **hiçbir deployment üretmez** ve sebebini sadece
   "Create Deployment" penceresinde gösterir. Deploy olmuyorsa önce buraya bak.

3. **favicon.ico RGBA olmalı.** RGB kaydedilirse Next.js derlemesi
   "The PNG is not in RGBA format" hatasıyla düşer.

4. **Kategori eklemek.** Kategoriler `categories` tablosunda ve `posts.category`
   yabancı anahtarla bağlı. Eskiden kodda sabit bir CHECK kısıtı vardı, kaldırıldı.
   Panelden eklenen kategori anında kullanılabilir.

5. **Düzenleme editörüne içerik yüklenmesi.** Sayfa açılırken editör henüz DOM'da
   olmadığı için içerik `loading` bitince ayrı bir effect'te yazılır. Ayrıca boş
   editörle kaydetmek mevcut içeriği silmesin diye koruma var.

6. **Editör stilleri iki yerde.** `components/RichEditor.tsx` içindeki
   `.yazi-editor` kuralları, `app/globals.css` içindeki `.post-content` kurallarının
   kopyası. Amaç: editörde görülen boyut, sitede çıkan boyutla birebir aynı olsun.
   Birini değiştirirsen diğerini de değiştir, yoksa yazarlar yanlış boyut görür.

7. **`posts` tablosunda `updated_at` kolonu YOK.** PostgREST'te olmayan bir kolonu
   `select` içine yazarsan sorgunun tamamı hataya düşer ve boş döner. Site haritası
   bu yüzden bir ara hiç yazı içermiyordu. `select('*')` güvenli, açık liste değil.

8. **`cookies()` önbelleği kapatır.** `lib/supabase/server.ts` çerez okuyor; bir
   sayfa ona dokunduğu anda Next.js rotayı zorunlu dinamik yapıyor ve
   `export const revalidate` hiçbir işe yaramıyor. Herkese açık okuma yapan
   sayfalarda `lib/supabase/public.ts` kullanılmalı.

9. **Site haritasında `revalidate` çalışmaz.** `app/sitemap.ts` bir metadata
   rotası; Next.js onu derleme anında statik dosyaya çeviriyor ve `revalidate`
   bu rotada geçersiz. Bir dönem `revalidate = 86400` yazılıydı ve site haritası
   20 Ağustos'tan 24 Eylül'e kadar dondu: panelden eklenen 13 test hiç içine
   girmedi, Google onları göremedi. Çözüm `export const dynamic = 'force-dynamic'`.

10. **`params` request-time API'dir.** `/yazi/[slug]` gibi parametreli bir rotaya
    `generateStaticParams` yazmazsan Next.js onu hiç önbelleğe almaz; sayfadaki
    `export const revalidate` sessizce hiçbir şey yapmaz. Derleme çıktısında
    `ƒ` işareti ve `.next/prerender-manifest.json` içinde boş `dynamicRoutes`
    bunun işaretidir.

11. **Liste sayfalarında `select('*')` kullanma.** 502 yazının tam metni 3,5 MB.
    Bu hem her sayfa yüklemesinde boşuna aktarılıyordu hem de Next'in veri
    önbelleği girdi başına boyut sınırına takılıyordu. `YAZI_LISTE_ALANLARI`
    sabitini kullan: aynı veri 283 KB.

12. **Punto değiştirme `<font>` üzerinden çalışır.** `execCommand('fontSize')` yalnızca
   1-7 arası değer kabul ettiği için önce 7 ile işaretlenip üretilen `<font size="7">`
   etiketleri kendi `<span style="font-size:…">`imizle değiştiriliyor. execCommand
   kullanımdan kalkmış sayılır ama contenteditable için hâlâ en pratik yol.

---

## Yazı içeriği editörü

`components/RichEditor.tsx`. Hem "yeni yazı" hem "yazıyı düzenle" sayfası bunu kullanır.

| Araç | Ne yapar |
|------|----------|
| Metin biçimi | Normal metin, Başlık 1/2/3 (h2/h3/h4), Alıntı |
| Yazı boyutu | Küçük / Normal / Büyük / Çok büyük hazır ölçek |
| px kutusu | Kendi puntonu yaz (10-72), Enter'a bas |
| B I U S | Kalın, italik, alt çizgi, üstü çizili |
| Listeler | Madde ve numaralı liste, yatay ayraç |
| Görsel | Bilgisayardan yükle (5 MB sınır) ya da adres yapıştır |

Sayfadaki `h1` yazının başlığıdır, o yüzden içerikteki "Başlık 1" aslında `h2` üretir.
SEO açısından doğrusu bu, bir sayfada tek `h1` olmalı.

Görsele tıklayınca üstte bir şerit açılır: genişlik (%40 / %65 / %85 / %100) ve
hizalama (sol / orta / sağ). Değerler görselin kendi `style` özniteliğine yazılır,
yüzde olduğu için mobilde de düzgün küçülür.

---

## SEO

Ağustos 2026'ya kadar site Google'da neredeyse görünmüyordu, çünkü **hiçbir yazı
sayfasında `generateMetadata` yoktu.** 510 yazının hepsi arama sonuçlarında
"The Cultiva yaşam, sanat & seyahat" başlığıyla çıkıyordu; Google açısından hepsi
birbirinin aynısı sayfalardı. Panelde doldurulan `meta_title` / `meta_description`
alanları kaydediliyor ama okunmuyordu.

Şimdi kurulan yapı:

| Dosya | Görevi |
|-------|--------|
| `lib/seo.ts` | `sayfaMetadata()` başlık/açıklama/canonical/OG/Twitter üretir; şema fonksiyonları |
| `components/JsonLd.tsx` | Yapısal veriyi sayfaya gömer |
| `app/sitemap.ts` | `/sitemap.xml`, tüm yazı/kategori/yazar/test adresleri |
| `app/robots.ts` | `/robots.txt`, admin ve panel taranmaz, sitemap'i işaret eder |
| `lib/supabase/public.ts` | Çerezsiz okuma istemcisi, önbelleklemeyi mümkün kılar |
| `lib/translations.ts` | Türkçe/İngilizce çeviri çiftleri, hreflang üretir |
| `next.config.ts` | Eski adresler için kalıcı yönlendirmeler |

Kurallar:

- Yeni bir herkese açık sayfa eklerken **mutlaka `generateMetadata` yaz** ve
  `sayfaMetadata()` kullan. Canonical adres olmadan sayfa kopya sayılabilir.
- Başlık ekini `sayfaMetadata` hallediyor. Kendin "| The Cultiva" ekleme, iki kez
  yazılır. Layout'taki `%s | The Cultiva` şablonu `title: { absolute }` ile atlanıyor.
- Yazıya özel açıklama sırası: `meta_description` → `excerpt` → içeriğin ilk 158 karakteri.
- Yönetim ve üyelik sayfalarına `robots: { index: false }` ver.

### Çok dillilik (hreflang)

Sitede 52 İngilizce yazı var, 41'i Türkçe yazıların çevirisi. Çiftler
`lib/translations.ts` içinde tutuluyor; eşleşmeler kapak görselinin aynı
olmasından tespit edildi.

Her yazı sayfası şunları üretiyor:

- `<html lang="en">`: İngilizce slug'lar next.config.ts rewrite ile app/(en)/en-yazi/[slug] rotasına gider (adres /yazi/<slug> kalır)
- Karşılıklı `hreflang` bağlantıları (kendisi + diğer dil + `x-default`)
- `og:locale` ve JSON-LD `inLanguage` doğru dilde
- Okuyucuya görünen "Bu yazıyı Türkçe oku" / "Read this article in English" bağlantısı
- Site haritasında `xhtml:link` alternatifleri

**Kural: hreflang karşılıklı olmalı.** İki sayfa da birbirini ve kendini
listelemezse Google eşleşmeyi tamamen yok sayar. `dilAlternatifleri()` bunu
otomatik yapıyor.

Yeni çeviri yayınlarsan `lib/translations.ts` içindeki `CEVIRI_CIFTLERI`
listesine bir satır ekle. Veritabanı kolonu yerine kodda tutuluyor çünkü liste
küçük, seyrek değişiyor ve sürüm kontrolünde görünür olması daha iyi.

### Önbellekleme

Eylül 2026'ya kadar sitedeki **hiçbir sayfa önbelleğe alınmıyordu**; hepsi her
ziyarette sıfırdan üretiliyordu (`x-vercel-cache: MISS`). Üç ayrı sebep vardı:

1. `siteAyarlari()` çerez okuyan istemciyi kullanıyordu. Bu fonksiyon
   `sayfaMetadata()` üzerinden **her sayfada** çağrılıyor; çereze dokunan rota
   zorunlu dinamik olur. Artık `lib/supabase/public.ts` kullanıyor.
2. Next.js 15'ten beri `fetch` varsayılan olarak önbelleğe alınmıyor. Artık
   `createPublicClient(saniye)` supabase-js'e kendi fetch'ini veriyor ve GET
   isteklerine `next: { revalidate }` ekliyor.
3. Parametreli rotalarda `generateStaticParams` yoktu (yukarıdaki 10. madde).

`generateStaticParams` derleme anında çalışıyor ve veritabanına gidiyor. Bir kere
Vercel derlemesi "supabaseUrl is required" ile düştü, sonraki denemede aynı kod
sorunsuz geçti. O yüzden bu fonksiyonlar `try/catch` ile sarılı: hata olursa boş
liste döndürüp derlemeyi ayakta tutuyorlar. Boş liste de rotayı ISR'de tutar,
sayfalar ilk ziyarette üretilip önbelleğe alınır.

Şu anki durum:

| Rota | Yenilenme |
|------|-----------|
| Veritabanından okuyan sayfalar (`/`, yazı, test, kategori, `/en`, `/en/quizzes`) | 1 gün (Aralık 2026 öncesi 2-5 dakikaydı) |
| İçeriği koddan gelen araç ve bilgi sayfaları (burç uyumu, isim uyumu, tema kartı, yıl kartı, yaşam yolu, melek sayıları, EN karşılıkları, günün tablosu, hakkında/iletişim/gizlilik) | süresiz (`revalidate = false`), yalnızca deploy ya da site ayarı kaydı yeniler. Yeni araç sayfası eklenirse aynısını yap. |
| `/sitemap.xml` | her istekte taze (dinamik) |
| `/testler/siralama`, `/panel`, `/admin` | dinamik (bilinçli) |

`/test/[slug]` bir dönem dinamikti çünkü her görüntülemede `play_count`
artırıyordu. Sayaç `/api/test-cozuldu` rotasına taşındı; hem sayfa önbelleğe
alınabilir oldu hem sayaç düzeldi. Eskiden `quizzes` tablosuna yazma yetkisi
sadece adminde olduğu için sayaç gerçek ziyaretçilerde hiç artmıyordu. Artık
"sayfayı açan" değil "teste başlayan" sayılıyor.

Aynı sayfadaki oturum kontrolü de istemciye taşındı (`QuizPlayer` içinde),
çünkü sunucuda oturum okumak çerez okumak demek ve önbeklemeyi engelliyordu.

**Vercel Hobby ISR yazma kotası (ayda 200K).** 6 Aralık 2026'da 30 günde 115K yazılmıştı: 5 dakikalık süre yüzünden her bot ziyareti sayfayı yeniden yazdırıyordu. Süreler 1 güne çıkarıldı. Panelden ya da içerik API'lerinden yapılan kayıt yalnızca değişen sayfayı ve liste sayfalarını temizler (ana sayfa, /en, /testler, /en/quizzes, test kategori sayfaları, site haritası): sunucuda `lib/onbellekSunucu.ts` `onbellegiTemizle()`, istemcide `lib/onbellekYenile.ts` `onbellegiYenile(yollar)`. Bütün siteyi temizlemek (`hepsi`) yalnızca site ayarı, kategori ve yazar adı değişikliğinde; her kayıtta hepsini temizlemek botların gezdiği yüzlerce sayfayı yeniden yazdırır. Diğer sayfalardaki benzer test/yazı kutuları en geç bir günde güncellenir. **Yeni bir panel ekranı veritabanına yazıyorsa `onbellegiYenile()` çağırmalı**, yoksa değişiklik en geç bir gün sonra görünür. Çözülme sayısı gibi kendiliğinden değişen sayılar günde bir güncellenir. Sık push da önbelleği sıfırlar. Bu yüzden `derleme-gerekli-mi.sh` (vercel.json `ignoreCommand`) yalnızca scripts/, .md, .sql, .gitignore ve eski aktarım dosyalarını değiştiren commit'lerde Vercel derlemesini atlar; siteye giren yeni bir klasör bu listeye girmemeli. Site ayarları kalıcı önbellekte (`createPublicClient('kalici')`), ayar kaydı bütün siteyi temizler.

### Test sayfalarının içeriği

Test sayfalarında bir dönem yalnızca başlık, tek cümlelik açıklama ve "Teste
başla" düğmesi vardı: 33 kelime. Buna rağmen "hangi friends karakterisin"
sorgusu sitenin bütün gösteriminin %12'siydi ama sayfa 9. sırada kalıyordu,
çünkü Google'ın değerlendireceği içerik yoktu.

`components/TestSayfaIcerik.tsx` testin altına şunları ekliyor:

- Sonuç tipleri (kişilik testinde karakterler, bilgi testinde rozetler)
- Sık sorulanlar
- Diğer testlere bağlantı (iç bağlantı için de değerli)

Metinlerin tamamı veritabanındaki mevcut veriden üretiliyor, elle içerik
girilmiyor. Yeni bir test yayınladığında bu bölüm kendiliğinden doluyor.

SSS metni hem ekranda hem JSON-LD `FAQPage` şemasında kullanılıyor ve ikisi de
`sikSorulanlar()` fonksiyonundan geliyor. Ayrışırlarsa Google yapısal veriyi
reddeder, o yüzden tek kaynaktan üretiliyor.

### Eski adresler

Bir yazının slug'ı değişirse eski adres 404 verir ve Google'da birikmiş değer
kaybolur. `next.config.ts` içindeki `eskiAdresler` listesine kaynak/hedef
ekleyerek kalıcı yönlendirme kur.

### Search Console

Site `sc-domain:thecultiva.com` olarak doğrulanmış, `sitemap.xml` gönderildi
(20 Ağustos 2026, durum Success).

20 Ağustos 2026 başlangıç değerleri (kıyas noktası):

| Ölçüm | Değer |
|-------|-------|
| Gösterim (10 gün) | 247 |
| Tıklama | 1 |
| CTR | %0.4 |
| Ortalama sıra | 29.2 |
| İndekslenmiş sayfa | 253 |

Birkaç sorgu zaten ilk sayfadaydı ama tıklama almıyordu, çünkü arama sonucunda
yazının başlığı değil site başlığı görünüyordu. Asıl düzeltilen şey buydu.

---

## Yapılacaklar

- [x] İletişim, Hakkında, Gizlilik sayfaları (Aralık 2026)
- [x] AdSense publisher ID'si (ca-pub-8048861879926764) ve ads.txt
- [ ] iletisim@thecultiva.com adresini gerçekten aç
- [ ] Instagram bağlantısı
- [ ] Kapağı olmayan 40 yazıya gerçek görsel
- [ ] Yazar sayfalarında biyografi ve fotoğrafı göster (`authors` tablosunda alanlar hazır)
- [x] Testleri paylaşma düğmesi (sonuç ekranında)
- [ ] Mobil görünümü baştan sona gözden geçir
- [ ] İçerik görsellerine `alt` metni (editörde alan yok, eklenmeli; görsel aramasından trafik gelir)
- [ ] Yazı sonuna "ilgili yazılar" bloğu (iç bağlantı, Google'ın site içi gezinmesini kolaylaştırır)
- [ ] `meta_title` / `meta_description` boş kalan yazıları doldur (özet yeterli ama özel yazılmış olanı daha iyi)
- [ ] Yazı sonu paylaşım düğmeleri

## İngilizce bölüm (Kasım 2026)

- Adresler: `/en` (İngilizce ana sayfa), `/en/quizzes`, `/en/quiz/<slug>`. İngilizce yazılar eski `/yazi/<slug>` adreslerinde kalıyor.
- Yazının dili `lib/translations.ts`'ten (çeviri çiftleri + `TEKIL_INGILIZCE`). Yeni bir İngilizce yazı yayınlarsan slug'ını oraya ekle; `/en` listesi ve menü dili buna bakıyor.
- Testin dili veritabanında: `quizzes.lang` (`tr` | `en`, varsayılan `tr`, bkz. `test-dil-ekle.sql`). Paneldeki test düzenleyicide "Dil" alanı var; `/api/quiz-import` gövdesine `"lang": "en"` eklenebilir.
- Arayüz metinleri `lib/i18n.ts`. Türkçe metinler eski bileşenlerdekiyle birebir aynı.
- İngilizce testlerde giriş, puan kaydı uyarıları ve şampiyonluk tablosu gösterilmiyor (o sayfalar yalnızca Türkçe).
- Menü (Navbar) dili yoldan çıkarıyor (`yolDili`). Türkçe menüye yalnızca sağda küçük bir "EN" bağlantısı eklendi.
- `<html lang>` sunucuda doğru gelir (6 Aralık 2026, Ahrefs "Hreflang and HTML lang mismatch" düzeltmesi): site iki kök düzene bölündü, `app/(tr)` ve `app/(en)`. İngilizce yazılar `/yazi/<slug>` adresinde kalır, `next.config.ts` rewrite ile `app/(en)/en-yazi/[slug]`ten sunulur; liste `lib/translations.ts`. Önbellek temizlerken `onbellekYollari()` iki yolu da verir. İki grup arasında gezinmek tam sayfa yüklemesi yapar.
- İngilizce testler, 2. dalga (28 Kasım 2026): `scripts/en-testler-2.js` → `node` ile çalıştırınca dengeyi kontrol edip `en-testler-2.json` üretir. 10 test, ABD Keyword Planner hacmine ve zayıf SERP'e göre seçildi: spirit animal, color personality, color season, which Greek god, godly parent, mythical creature, fruit, dog breed, 12 archetypes, Greek mythology quiz.
- Büyük JSON'u panele aktarmanın kolay yolu: admin sayfasına geçici bir `<input type=file>` ekleyip dosyayı yükle, `files[0].text()` ile okuyup `/api/quiz-import`'a gönder.
