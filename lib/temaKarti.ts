/*
  Tema kartı (tarot doğum kartı). Aralık 2026'da sosyal medyada yayılan "tema kartın ne?" akımı için.
  Sayfalar: /tema-karti (hesaplayıcı: kişisel ve ilişki), /tema-karti/<no>-<kart> (22 Büyük Arkana kartı).

  Hesap (en yaygın yöntem): doğum tarihindeki bütün rakamlar tek tek toplanır; toplam 22'den büyükse
  rakamları yeniden toplanır; tam 22 çıkarsa 0 numaralı Joker. İlişki kartında iki tarihin bütün
  rakamları birlikte toplanır. Kart sırası Rider-Waite-Smith (8 Güç, 11 Adalet).
  Yöntemin kaynağı: Mary K. Greer, Tarot for Your Self (1984) ve Tarot Constellations (1987).
  Görseller: Pamela Colman Smith'in 1909 Rider-Waite destesi, Wikimedia Commons, kamu malı.
*/

export type TemaKarti = {
  no: number; ad: string; en: string; slug: string; gorsel: string
  anahtar: string[]; kisisel: string; iliski: string; golge: string; tavsiye: string
}

const G = (dosya: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(`RWS Tarot ${dosya}.jpg`)}?width=360`

export const KARTLAR: TemaKarti[] = [
  { no: 0, ad: 'Joker', en: 'The Fool', slug: '0-joker', gorsel: G('00 Fool'),
    anahtar: ['yeni başlangıç', 'özgürlük', 'cesaret', 'merak'],
    kisisel: 'Joker, uçurumun kenarında elinde küçük bir bohçayla yürüyen bir gezgindir. Tema kartın Joker\'se hayatın boyunca yeni sayfalar açmaktan, bilinmeyene adım atmaktan korkmayan birisin. Planlardan çok merakla hareket eder, her şeyi ilk kez yaşıyormuş gibi bakarsın.',
    iliski: 'İlişkinizin tema kartı Joker\'se bağınız spontane, eğlenceli ve maceracı. Birlikte yeni şeyler denemek sizi besler. Bu enerjinin uzun soluklu olması için zaman zaman nereye gittiğinizi birlikte konuşmanız gerekebilir.',
    golge: 'Düşünmeden atılmak, sorumluluktan kaçmak, hep yeni bir başlangıç arayıp hiçbir şeyi bitirmemek.',
    tavsiye: 'Cesaretini koru, ama atlamadan önce bir kez aşağı bak.' },
  { no: 1, ad: 'Büyücü', en: 'The Magician', slug: '1-buyucu', gorsel: G('01 Magician'),
    anahtar: ['irade', 'yetenek', 'odak', 'eyleme geçmek'],
    kisisel: 'Büyücü, masasında dört elementin simgeleriyle durur: elinde gereken her şey vardır. Tema kartın Büyücü\'yse fikirlerini hayata geçirme gücün yüksek. İkna edici, becerikli ve kararlısın; bir şeyi gerçekten istediğinde yolunu bulursun.',
    iliski: 'İlişkinizin tema kartı Büyücü\'yse aranızda güçlü bir çekim ve birlikte bir şeyler yaratma isteği var. Biriniz ya da ikiniz de ilişkiye inisiyatif getiriyor. Bu bağın sağlam kalması için sözlerin ve niyetlerin açık olması önemli.',
    golge: 'Yeteneğini insanları yönlendirmek için kullanmak, söz verip yapmamak, gösterişe kaçmak.',
    tavsiye: 'Gücün odaklandığında ortaya çıkıyor; dağılma.' },
  { no: 2, ad: 'Azize', en: 'The High Priestess', slug: '2-azize', gorsel: G('02 High Priestess'),
    anahtar: ['sezgi', 'sır', 'iç bilgi', 'sessizlik'],
    kisisel: 'Azize, iki sütunun arasında, perdenin önünde sessizce oturur. Tema kartın Azize ise güçlü bir sezgin var; insanların söylemediklerini duyarsın. Dışarıdan sakin ve gizemli görünürsün, içinde ise zengin bir dünya taşırsın.',
    iliski: 'İlişkinizin tema kartı Azize ise sözsüz anlaşabildiğiniz, derin bir bağınız var. Birbirinizi bir bakıştan anlarsınız. Ama söylenmeyenler birikirse aranıza mesafe girebilir; sessizlik her zaman anlaşma demek değildir.',
    golge: 'Duygularını saklamak, mesafeli durmak, her şeyi içinde çözmeye çalışmak.',
    tavsiye: 'İç sesine güven, ama bazen onu yüksek sesle söyle.' },
  { no: 3, ad: 'İmparatoriçe', en: 'The Empress', slug: '3-imparatorice', gorsel: G('03 Empress'),
    anahtar: ['bereket', 'şefkat', 'yaratıcılık', 'doğa'],
    kisisel: 'İmparatoriçe, buğday tarlalarının ortasında, rahat bir tahtta oturur. Tema kartın İmparatoriçe ise şefkatli, yaratıcı ve hayatın güzelliklerine açıksın. İnsanları büyütmeyi, beslemeyi, bir yeri yuva hâline getirmeyi iyi bilirsin.',
    iliski: 'İlişkinizin tema kartı İmparatoriçe ise sıcak, besleyici ve yuva kurmaya yatkın bir bağınız var. Birlikteyken rahat ve güvende hissedersiniz. Önemli olan, bakım verenin hep aynı kişi olmaması.',
    golge: 'Aşırı fedakârlık, sevdiklerini boğacak kadar korumak, kendini ihmal etmek.',
    tavsiye: 'Başkalarını beslediğin kadar kendini de besle.' },
  { no: 4, ad: 'İmparator', en: 'The Emperor', slug: '4-imparator', gorsel: G('04 Emperor'),
    anahtar: ['düzen', 'sorumluluk', 'güven', 'liderlik'],
    kisisel: 'İmparator, taş bir tahtta, elinde asasıyla dimdik oturur. Tema kartın İmparator\'sa düzen kuran, sorumluluk alan ve sözüne güvenilen birisin. Karmaşa seni yorar; planlı, sağlam ve öngörülebilir bir hayat istersin.',
    iliski: 'İlişkinizin tema kartı İmparator\'sa bağınız güven ve istikrar üzerine kurulu. Ortak planlar yapmak, birlikte bir düzen oturtmak size iyi gelir. Bu ilişkinin sınavı, koruyuculuğun kontrole dönüşmemesi.',
    golge: 'Katılık, her şeyi kontrol etme isteği, duygulara yer bırakmamak.',
    tavsiye: 'Sağlam bir zemin kur, ama üzerinde esneyebileceğin yer bırak.' },
  { no: 5, ad: 'Aziz', en: 'The Hierophant', slug: '5-aziz', gorsel: G('05 Hierophant'),
    anahtar: ['gelenek', 'değerler', 'öğretmek', 'aidiyet'],
    kisisel: 'Aziz (Başrahip), önünde diz çökmüş iki öğrenciye bilgisini aktarır. Tema kartın Aziz ise değerleri olan, öğrenmeyi ve öğretmeyi seven birisin. Geleneklere, ailene ve ait olduğun topluluğa önem verirsin; insanlar senden akıl danışır.',
    iliski: 'İlişkinizin tema kartı Aziz ise ortak değerler bağınızın merkezinde. Aile onayı, resmîleşme ve birlikte bir düzen kurmak önemli temalar. Kalıplara sıkışmadan kendi ilişkinizin kurallarını da yazmanız gerekebilir.',
    golge: 'Kurallara körü körüne bağlılık, farklı olanı yargılamak, "hep böyle yapılır" demek.',
    tavsiye: 'Geleneği taşı, ama sorgulamaktan da vazgeçme.' },
  { no: 6, ad: 'Aşıklar', en: 'The Lovers', slug: '6-asiklar', gorsel: G('06 Lovers'),
    anahtar: ['seçim', 'uyum', 'aşk', 'değerler'],
    kisisel: 'Aşıklar kartında bir meleğin altında duran iki insan vardır. Tema kartın Aşıklar ise hayatın önemli seçimler etrafında şekilleniyor. İlişkilere, uyuma ve kalbinle aklının aynı şeyi söylemesine büyük değer verirsin.',
    iliski: 'İlişkinizin tema kartı Aşıklar ise aranızda güçlü bir çekim ve derin bir uyum var. Bu kart aynı zamanda bilinçli bir seçimi anlatır: birbirinizi her gün yeniden seçmek bu ilişkinin özü.',
    golge: 'Kararsızlık, başkalarının onayına bağlı kalmak, kendini ilişkide kaybetmek.',
    tavsiye: 'Seçimini kalbinle yap, ama arkasında durmayı da bil.' },
  { no: 7, ad: 'Araba', en: 'The Chariot', slug: '7-araba', gorsel: G('07 Chariot'),
    anahtar: ['kararlılık', 'hedef', 'ilerleme', 'zafer'],
    kisisel: 'Araba kartında bir savaşçı, iki sfenksin çektiği arabasıyla ilerler. Tema kartın Araba ise hedef odaklı, kararlı ve rekabetçisin. Bir şeyi kafana koyduğunda engeller seni durduramaz; zıt yönlere çeken güçleri bile tek bir yöne sürersin.',
    iliski: 'İlişkinizin tema kartı Araba ise birlikte yol alan, ortak hedeflere koşan bir çiftsiniz. Birbirinizi motive edersiniz. Yönünüz ayrıştığında ise direksiyonu kimin tutacağı tartışmaya dönüşebilir.',
    golge: 'Her şeyi kazanılacak bir yarış gibi görmek, sabırsızlık, kontrolü bırakamamak.',
    tavsiye: 'Hedefe odaklan, ama yanındakinin hızını da unutma.' },
  { no: 8, ad: 'Güç', en: 'Strength', slug: '8-guc', gorsel: G('08 Strength'),
    anahtar: ['içsel güç', 'sabır', 'şefkat', 'cesaret'],
    kisisel: 'Güç kartında bir kadın, bir aslanın ağzını zorlamadan, yumuşacık bir dokunuşla kapatır. Tema kartın Güç ise gücünü sesinden değil sabrından alırsın. Zor durumlarda sakin kalır, insanları kırmadan ikna edersin.',
    iliski: 'İlişkinizin tema kartı Güç ise tutkunun şefkatle yönetildiği bir bağınız var. Zor zamanları birlikte atlatabilirsiniz. Bu ilişkinin en büyük sermayesi sabır ve birbirinize gösterdiğiniz yumuşaklık.',
    golge: 'Fazla sabretmek, öfkeyi bastırmak, her şeye katlanmayı güç sanmak.',
    tavsiye: 'Yumuşaklık zayıflık değildir; ama sınırını da koru.' },
  { no: 9, ad: 'Ermiş', en: 'The Hermit', slug: '9-ermis', gorsel: G('09 Hermit'),
    anahtar: ['içe dönüş', 'bilgelik', 'yalnızlık', 'arayış'],
    kisisel: 'Ermiş, bir dağın tepesinde elinde feneriyle tek başına durur. Tema kartın Ermiş ise derin düşünen, kendi yolunu kendisi bulan birisin. Kalabalıktan çok anlamlı birkaç sohbeti seversin; yalnız kalmak senin için bir ihtiyaçtır.',
    iliski: 'İlişkinizin tema kartı Ermiş ise derin ama alan isteyen bir bağınız var. Birbirinizin yalnız kalma ihtiyacına saygı gösterdiğinizde ilişki güçlenir. Bu ihtiyaç, reddedilmek olarak algılanmamalı.',
    golge: 'Kendini fazla soyutlamak, yardım istememek, mesafeyi koruma kalkanı yapmak.',
    tavsiye: 'Fenerini başkalarının yolunu aydınlatmak için de kullan.' },
  { no: 10, ad: 'Kader Çarkı', en: 'Wheel of Fortune', slug: '10-kader-carki', gorsel: G('10 Wheel of Fortune'),
    anahtar: ['döngü', 'değişim', 'zamanlama', 'şans'],
    kisisel: 'Kader Çarkı, gökyüzünde dönen büyük bir tekerlektir. Tema kartın Kader Çarkı ise hayatın iniş çıkışlarla dolu, ama her dönemeçten bir şey öğrenirsin. Değişime uyum sağlamakta ve doğru anı yakalamakta ustasın.',
    iliski: 'İlişkinizin tema kartı Kader Çarkı ise bağınız güçlü bir "olması gerekiyormuş" hissi taşıyor. İyi dönemlerde birlikte büyür, zor dönemlerde çarkın yeniden döneceğini bilirsiniz. Zamanlama bu ilişkide her şey.',
    golge: 'Her şeyi kadere bağlayıp sorumluluk almamak, değişime direnmek.',
    tavsiye: 'Çark döner; sen de ona direnmek yerine onunla dön.' },
  { no: 11, ad: 'Adalet', en: 'Justice', slug: '11-adalet', gorsel: G('11 Justice'),
    anahtar: ['denge', 'dürüstlük', 'hakkaniyet', 'sorumluluk'],
    kisisel: 'Adalet, bir elinde kılıç, öbüründe terazi tutar. Tema kartın Adalet ise dürüstlüğe ve hakkaniyete önem veren birisin. Kararlarını tartarak verir, sonuçlarını üstlenirsin; haksızlık karşısında susamazsın.',
    iliski: 'İlişkinizin tema kartı Adalet ise bağınız eşitlik ve karşılıklılık üzerine kurulu. Verilen sözler ciddiye alınır, emek iki taraftan da beklenir. Dengenin bozulduğu yerde açık bir konuşma her şeyi düzeltir.',
    golge: 'Fazla yargılayıcı olmak, hesap tutmak, duyguları mantığa feda etmek.',
    tavsiye: 'Teraziyi dengede tut, ama kalbi de kefeye koy.' },
  { no: 12, ad: 'Asılan Adam', en: 'The Hanged Man', slug: '12-asilan-adam', gorsel: G('12 Hanged Man'),
    anahtar: ['teslimiyet', 'bekleyiş', 'yeni bakış', 'fedakârlık'],
    kisisel: 'Asılan Adam, bir ağaçtan baş aşağı sarkar ama yüzü sakindir. Tema kartın Asılan Adam ise olaylara herkesten farklı bir açıdan bakarsın. Acele etmez, beklemenin ve bırakmanın değerini bilirsin.',
    iliski: 'İlişkinizin tema kartı Asılan Adam ise bekleyiş ve fedakârlık bağınızın temaları arasında. Birbiriniz için bir şeylerden vazgeçmeyi bilirsiniz. İlişkinin askıda kalmaması için ne beklediğinizi açıkça konuşmak önemli.',
    golge: 'Kararsızlıkta takılı kalmak, kurban rolüne girmek, harekete geçmeyi ertelemek.',
    tavsiye: 'Bakış açını değiştirmek bazen her şeyi değiştirir.' },
  { no: 13, ad: 'Ölüm', en: 'Death', slug: '13-olum', gorsel: G('13 Death'),
    anahtar: ['dönüşüm', 'son ve başlangıç', 'bırakmak', 'yenilenme'],
    kisisel: 'Adı korkutsa da Ölüm kartı tarotta çoğunlukla fiziksel bir ölümü değil, dönüşümü anlatır. Tema kartın Ölüm ise hayatın büyük değişimlerle şekilleniyor. Bitenleri bırakıp yeniden başlama gücün çoğu insandan fazla.',
    iliski: 'İlişkinizin tema kartı Ölüm ise bu bağ ikinizi de dönüştürüyor. Bu kart ilişkinin biteceği anlamına gelmez; eski alışkanlıkların, eski hâllerinizin bittiğini anlatır. Birlikte değişebildiğiniz sürece güçlenirsiniz.',
    golge: 'Değişimden korkup eskiye tutunmak ya da her şeyi yakıp yıkmak.',
    tavsiye: 'Biten şey, yenisine yer açar.' },
  { no: 14, ad: 'Denge', en: 'Temperance', slug: '14-denge', gorsel: G('14 Temperance'),
    anahtar: ['ölçülülük', 'uyum', 'sabır', 'şifa'],
    kisisel: 'Denge (Ölçülülük) kartında bir melek, iki kap arasında suyu dökmeden aktarır. Tema kartın Denge ise uyum kuran, ortayı bulan ve sabırlı birisin. Zıt şeyleri bir araya getirmekte ve gergin ortamları yatıştırmakta ustasın.',
    iliski: 'İlişkinizin tema kartı Denge ise farklılıklarınızın birbirini tamamladığı, iyileştirici bir bağınız var. Birlikteyken sakinleşirsiniz. Bu ilişki acele etmeden, adım adım büyüdüğünde en güzel hâline ulaşır.',
    golge: 'Çatışmadan kaçmak için kendini geri çekmek, her şeyi ılımlı tutup tutkuyu söndürmek.',
    tavsiye: 'Denge durağanlık değil, sürekli küçük ayarlardır.' },
  { no: 15, ad: 'Şeytan', en: 'The Devil', slug: '15-seytan', gorsel: G('15 Devil'),
    anahtar: ['tutku', 'arzu', 'bağımlılık', 'gölge'],
    kisisel: 'Şeytan kartında zincirli iki figür vardır, ama zincirler gevşektir: istedikleri an çıkabilirler. Tema kartın Şeytan ise güçlü arzuları, tutkusu ve karizması olan birisin. Hayatın tadını çıkarmayı bilirsin; seni zorlayan şey bazen bırakmayı bilmemek.',
    iliski: 'İlişkinizin tema kartı Şeytan ise aranızda yoğun bir çekim ve tutku var. Bu güçlü enerji, kıskançlık ya da bağımlılık örüntülerine dönüşmediği sürece ilişkinizi canlı tutar. Birbirinize alan tanımak bu bağın anahtarı.',
    golge: 'Bağımlılık, kıskançlık, sağlıksız bir döngüde kalmak.',
    tavsiye: 'Zincirler sandığından gevşek; istediğin an çıkabilirsin.' },
  { no: 16, ad: 'Yıkılan Kule', en: 'The Tower', slug: '16-yikilan-kule', gorsel: G('16 Tower'),
    anahtar: ['ani değişim', 'sarsıntı', 'uyanış', 'gerçek'],
    kisisel: 'Yıkılan Kule kartında yıldırım bir kulenin tepesine düşer. Tema kartın Kule ise hayatın ani değişimlerle ilerliyor, ama her sarsıntıdan daha sağlam çıkarsın. Sahte olan her şeyi yıkıp gerçeği ortaya çıkaran bir yanın var.',
    iliski: 'İlişkinizin tema kartı Yıkılan Kule ise bağınız sarsıcı ama aydınlatıcı. Hayaller ya da beklentiler yıkıldığında altındaki gerçek temel ortaya çıkar. Birlikte zorlukları aşan çiftler bu kartta güçlenir.',
    golge: 'Krizleri kendi elinle büyütmek, değişim yerine yıkımı seçmek.',
    tavsiye: 'Yıkılan şey, zaten sağlam değildi.' },
  { no: 17, ad: 'Yıldız', en: 'The Star', slug: '17-yildiz', gorsel: G('17 Star'),
    anahtar: ['umut', 'ilham', 'şifa', 'iyimserlik'],
    kisisel: 'Yıldız kartında bir kadın, yıldızlı gökyüzü altında suyu toprağa ve göle döker. Tema kartın Yıldız ise umut dolu, ilham veren ve iyileştiren birisin. Karanlık zamanlarda bile ışığı görürsün; insanlar yanında kendini daha iyi hisseder.',
    iliski: 'İlişkinizin tema kartı Yıldız ise birbirinize ilham veren, iyileştiren bir bağınız var. Birlikte geleceğe umutla bakarsınız. Birbirinizi idealize etmeden, olduğunuz gibi kabul ettiğinizde bu ışık daha da parlar.',
    golge: 'Gerçeklerden kaçıp hayallerde yaşamak, fazla saf olmak.',
    tavsiye: 'Umudun bir yol haritası; ona doğru yürü.' },
  { no: 18, ad: 'Ay', en: 'The Moon', slug: '18-ay', gorsel: G('18 Moon'),
    anahtar: ['sezgi', 'belirsizlik', 'bilinçaltı', 'hayal gücü'],
    kisisel: 'Ay kartında iki kule arasında bir yol, ayın altında uluyan bir köpek ve bir kurt vardır. Tema kartın Ay ise güçlü bir hayal gücün ve sezgilerin var. Duygularını derinden yaşarsın; bazen kendi kafandaki senaryolar gerçekten daha yüksek sesle konuşur.',
    iliski: 'İlişkinizin tema kartı Ay ise bağınız duygusal, derin ve biraz gizemli. Birbirinizi sezgiyle anlarsınız, ama yanlış anlamalara da açıksınız. Güven, açık iletişimle adım adım kurulduğunda bu ilişki çok güzelleşir.',
    golge: 'Kuruntu, belirsizlikten kaçmak için kendini kandırmak, duygusal dalgalanmalar.',
    tavsiye: 'Korktuğun gölgelerin çoğu, ışık yakınca kaybolur.' },
  { no: 19, ad: 'Güneş', en: 'The Sun', slug: '19-gunes', gorsel: G('19 Sun'),
    anahtar: ['neşe', 'başarı', 'açıklık', 'canlılık'],
    kisisel: 'Güneş kartında parlayan bir güneşin altında beyaz bir ata binmiş neşeli bir çocuk vardır. Tema kartın Güneş ise enerjin bulaşıcı, iyimserliğin güçlü. Kendini açıkça ifade eder, gittiğin her yeri aydınlatırsın.',
    iliski: 'İlişkinizin tema kartı Güneş ise bağınız sıcak, şeffaf ve mutlu. Birlikte görünür olmaktan, hayatın tadını çıkarmaktan keyif alırsınız. Tarottaki en olumlu kartlardan biri; neşenizi korumak bu ilişkinin işi.',
    golge: 'Her şeyi pembe görmek, sorunları görmezden gelmek, ilgi odağı olma ihtiyacı.',
    tavsiye: 'Işığını paylaş; azalmaz, çoğalır.' },
  { no: 20, ad: 'Mahkeme', en: 'Judgement', slug: '20-mahkeme', gorsel: G('20 Judgement'),
    anahtar: ['uyanış', 'çağrı', 'affetmek', 'yeniden doğuş'],
    kisisel: 'Mahkeme (Yargı) kartında bir melek borusunu çalar ve insanlar uyanır. Tema kartın Mahkeme ise hayatının önemli dönemeçlerinde güçlü bir iç çağrı duyarsın. Geçmişinle hesaplaşmayı, ders çıkarmayı ve yeniden başlamayı bilirsin.',
    iliski: 'İlişkinizin tema kartı Mahkeme ise geçmişle yüzleşmek ve ikinci şans bağınızın temaları arasında. Affetmeyi bildiğinizde ilişki yenilenir. Birlikte büyüdüğünüz, birbirinizi uyandırdığınız bir bağ.',
    golge: 'Kendini ya da başkalarını sürekli yargılamak, geçmişi bırakamamak.',
    tavsiye: 'Çağrıyı duyduğunda ertelemeden cevap ver.' },
  { no: 21, ad: 'Dünya', en: 'The World', slug: '21-dunya', gorsel: G('21 World'),
    anahtar: ['tamamlanma', 'bütünlük', 'başarı', 'yolculuk'],
    kisisel: 'Dünya kartında bir defne çelenginin içinde dans eden bir figür vardır: Büyük Arkana\'nın son kartı, yolculuğun tamamlanışı. Tema kartın Dünya ise başladığını bitiren, bütünlüklü ve dünyaya açık birisin. Farklı kültürleri, yerleri ve insanları merak edersin.',
    iliski: 'İlişkinizin tema kartı Dünya ise olgun, tamamlanmış hissi veren bir bağınız var. Birlikte dünyaya açılmak, seyahat etmek, büyük bir döngüyü birlikte kapatmak size iyi gelir.',
    golge: 'Bir şeyi bitirememe korkusu ya da bittikten sonra boşluğa düşmek.',
    tavsiye: 'Bir döngü kapanınca yenisi başlar; dansa devam et.' },
]

export const kartBul = (slug: string) => KARTLAR.find(k => k.slug === slug) ?? null

const rakamToplami = (n: number) => String(n).split('').reduce((t, c) => t + Number(c), 0)

/** Tarih(ler)deki bütün rakamları toplayıp 0-21 arasına indirger. Adımları da döner. */
export function temaHesapla(...tarihler: string[]) {
  const rakamlar = tarihler.join('').replace(/\D/g, '').split('').map(Number)
  const toplam = rakamlar.reduce((t, r) => t + r, 0)
  const adimlar = [toplam]
  let n = toplam
  while (n > 22) { n = rakamToplami(n); adimlar.push(n) }
  const no = n === 22 ? 0 : n
  return { toplam, adimlar, kart: KARTLAR[no] }
}
