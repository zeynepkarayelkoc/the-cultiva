// Türkçe testler (4 Aralık 2026): Hogwarts binası (Seçmen Şapka) ve Stranger Things.
// Keyword Planner (Türkiye):
//   "hangi harry potter binasındasın" 1K-10K (+%900), "hogwarts binası testi" 1K-10K (+%900)
//     HBO'nun Harry Potter dizisi yaklaşırken yükselişte. Rakip: ahaslides (blog), habertürk (bilgi testi, binaya yerleştirmiyor).
//   "hangi stranger things karakterisin" 1K-10K. Web aramasında Türkçe test bulunamadı.
// Bina özellikleri kitaplardaki Seçmen Şapka şarkısına ve bina tanımlarına dayanıyor; Stranger Things için
// karakterlerin ilk sezonlardan bilinen özellikleri kullanıldı, final sezonuna dair spoiler yok.
// node scripts/tr-testler-aralik-4.js -> tr-testler-aralik-4.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

// 4 sonuç, 12 soru × 4 şık: her sonuç 12 kez
const hogwarts = { title: 'Hangi Harry Potter Binasındasın? Seçmen Şapka Testi', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Harry Potter binasındasın: Gryffindor, Hufflepuff, Ravenclaw ya da Slytherin? 12 soruluk Hogwarts binası testi, Seçmen Şapka gibi karakterine bakıp seni bir binaya yerleştiriyor.',
  questions: [
    K('Hogwarts\'a ilk günün. Trende ne yapıyorsun?', [['Kompartıman kompartıman dolaşıp herkesle tanışıyorum', 'gry'], ['Atıştırmalıkları paylaşıyor, yalnız oturana yer açıyorum', 'huf'], ['Ders kitaplarını şimdiden karıştırıyorum', 'rav'], ['Kimin hangi aileden geldiğini öğreniyorum', 'sly']]),
    K('Bir arkadaşın kuralları çiğneyip başını belaya soktu. Sen?', [['Yanında dururum, hatta önce ben giderim', 'gry'], ['Ona sadık kalırım ama doğruyu söylemesine de yardım ederim', 'huf'], ['Durumu çözecek akıllıca bir yol bulurum', 'rav'], ['Bu işten nasıl zarar görmeden çıkacağımızı hesaplarım', 'sly']]),
    K('En sevdiğin ders hangisi olurdu?', [['Karanlık Sanatlara Karşı Savunma', 'gry'], ['Bitkibilim', 'huf'], ['Tılsımlar', 'rav'], ['İksir', 'sly']]),
    K('Ayna Erised\'e baktın. Ne görüyorsun?', [['Herkesin önünde büyük bir kahramanlık yaparken kendimi', 'gry'], ['Sevdiklerimle dolu, kalabalık ve huzurlu bir sofra', 'huf'], ['Henüz kimsenin çözemediği bir sırrı çözdüğümü', 'rav'], ['Büyücülük dünyasının en güçlü insanlarından biri olduğumu', 'sly']]),
    K('Hangi büyülü yaratık sana daha yakın?', [['Bir hipogrif, gururlu ve cesur', 'gry'], ['Bir niffler, sevimli ve azimli', 'huf'], ['Bir anka kuşu, bilge ve özgür', 'rav'], ['Bir yılan, sessiz ve keskin', 'sly']]),
    K('Ortak salonunun nasıl olmasını isterdin?', [['Bir kulede, şömine başında, gürültülü ve sıcak', 'gry'], ['Mutfaklara yakın, yuvarlak kapılı, bitkilerle dolu', 'huf'], ['Yüksekte, yıldızlara bakan, kitap dolu bir oda', 'rav'], ['Gölün altında, yeşil ışıklı, şık ve sessiz', 'sly']]),
    K('Bir grup ödevinde hangi roldesin?', [['Sunumu ben yaparım, sahne benim', 'gry'], ['Herkesin işini bitirmesine yardım ederim, en çok ben çalışırım', 'huf'], ['Fikri ben bulurum, ayrıntıları ben düşünürüm', 'rav'], ['Planı ben kurarım, kimin ne yapacağını ben belirlerim', 'sly']]),
    K('Seni en çok ne kızdırır?', [['Korkaklık ve zayıfı ezen insanlar', 'gry'], ['Haksızlık ve kayırmacılık', 'huf'], ['Düşünmeden konuşan, merak etmeyen insanlar', 'rav'], ['Hak ettiğim değerin bana verilmemesi', 'sly']]),
    K('Quidditch maçında hangi mevkidesin?', [['Arayıcı. Altın Top benim', 'gry'], ['Tutucu. Takımı ben korurum', 'huf'], ['Tribünde, oyunun stratejisini analiz ediyorum', 'rav'], ['Vurucu. Rakibi oyundan ben düşürürüm', 'sly']]),
    K('Yasak bir koridor gördün. Ne yaparsın?', [['Hemen girerim, macera beni çağırıyor', 'gry'], ['Bir öğretmene haber veririm, biri zarar görmesin', 'huf'], ['Önce neden yasak olduğunu araştırırım', 'rav'], ['Girerim, ama kimseye görünmeden ve işime yarayacaksa', 'sly']]),
    K('Bir patronus çağırsan hangi hayvan olurdu?', [['Bir aslan', 'gry'], ['Bir porsuk', 'huf'], ['Bir kartal', 'rav'], ['Bir kurt', 'sly']]),
    K('Son soru: Seçmen Şapka kulağına eğildi. Ne fısıldıyorsun?', [['Beni en cesur olanların yanına koy', 'gry'], ['Nereye koyarsan koy, sadakatle çalışırım', 'huf'], ['Beni düşünenlerin, merak edenlerin yanına koy', 'rav'], ['Beni büyük işler yapacağım yere koy', 'sly']]),
  ],
  outcomes: [
    { key: 'gry', title: 'Gryffindor', color: '#7f1d1d', description: 'Seçmen Şapka hiç düşünmedi: Gryffindor! Cesur, gözü kara ve haksızlık karşısında susmayan birisin. Kurucusu Godric Gryffindor\'dan bu yana binanın simgesi aslan, renkleri kırmızı ve altın. Ortak salonu bir kulede, Şişman Hanım\'ın portresinin arkasında. Harry, Hermione ve Ron da burada. Tek kusurun bazen düşünmeden dalman.' },
    { key: 'huf', title: 'Hufflepuff', color: '#a16207', description: 'Seçmen Şapka seni Hufflepuff\'a koydu! Sadık, çalışkan, adil ve sabırlısın; herkes sana güvenir. Kurucusu Helga Hufflepuff hiçbir öğrenciyi geri çevirmezdi. Simgesi porsuk, renkleri sarı ve siyah, ortak salonu mutfaklara yakın, sıcacık bir oda. Cedric Diggory ve Newt Scamander da bu binadan. Hufflepuff\'ı küçümseyenler, onu hiç tanımamış olanlardır.' },
    { key: 'rav', title: 'Ravenclaw', color: '#1e3a8a', description: 'Seçmen Şapka seni Ravenclaw\'a koydu! Meraklı, zeki, yaratıcı ve kendine has birisin. Kurucusu Rowena Ravenclaw\'ın sözü binanın ruhunu anlatır: ölçüsüz zekâ, insanın en büyük hazinesidir. Simgesi kartal, renkleri mavi ve bronz; ortak salonuna girmek için bir bilmeceyi çözmen gerekir. Luna Lovegood ve Cho Chang da burada.' },
    { key: 'sly', title: 'Slytherin', color: '#14532d', description: 'Seçmen Şapka seni Slytherin\'e koydu! Hırslı, kurnaz, kararlı ve doğuştan lidersin. Kurucusu Salazar Slytherin\'den bu yana simgesi yılan, renkleri yeşil ve gümüş, ortak salonu gölün altında. Binanın kötü bir ünü var, ama hırs tek başına kötülük değildir: Severus Snape de bu binadandı ve hikâyenin en büyük sırlarından birini taşıyordu.' },
  ] }

// 8 sonuç, 12 soru × 4 şık = 48, her sonuç 6 kez (kalıp 0-3, 4-7 tekrar)
const stranger = { title: 'Hangi Stranger Things Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Stranger Things karakterisin: Eleven, Mike, Dustin, Lucas, Will, Max, Steve ya da Nancy? 12 soruluk kişilik testiyle Hawkins\'te hangi karaktere benzediğini bul.',
  questions: [
    K('Hawkins\'te tuhaf şeyler oluyor. İlk tepkin?', [['Sessizce hissederim, bir şeylerin yanlış gittiğini herkesten önce bilirim', 'ele'], ['Arkadaşları toplarım, bir plan yaparız', 'mik'], ['Hemen araştırmaya başlarım, bilimsel bir açıklaması vardır', 'dus'], ['Önce şüphelenirim, kanıt görmeden inanmam', 'luc']]),
    K('Arkadaşların seni nasıl tarif eder?', [['Hassas, yaratıcı, sessiz ama güçlü', 'wil'], ['Sert görünen ama içi yumuşak biri', 'max'], ['Sonradan en iyi abi olan biri', 'ste'], ['Kararlı, hırslı ve gerçeğin peşini bırakmayan', 'nan']]),
    K('En sevdiğin atıştırmalık?', [['Waffle, tabii ki', 'ele'], ['Pizza, masa başında arkadaşlarla', 'mik'], ['Puding. Kimse benimkine dokunmasın', 'dus'], ['Ne bulursam, yeter ki hızlı olsun', 'luc']]),
    K('Boş bir öğleden sonra?', [['Resim yaparım, kafamdaki dünyaları çizerim', 'wil'], ['Kaykayımı alıp atari salonuna giderim', 'max'], ['Saçımı yaparım, sonra arkadaşlarımı kollarım', 'ste'], ['Bir haberin peşine düşerim', 'nan']]),
    K('Bir Dungeons & Dragons oyununda hangi roldesin?', [['Oynamam, ama gücümle zarları uçurabilirim', 'ele'], ['Zindan Efendisi. Oyunu ben yönetirim', 'mik'], ['Ozan. Herkesi güldüren, her şeyi bilen', 'dus'], ['Okçu. Gerçekçi ve isabetli', 'luc']]),
    K('Seni en çok ne korkutur?', [['Bir daha o karanlık yere dönmek', 'wil'], ['Geçmişimin peşimi bırakmaması', 'max'], ['Sevdiğim çocuklara bir şey olması', 'ste'], ['Kimsenin bana inanmaması', 'nan']]),
    K('Sevdiklerin tehlikede. Ne yaparsın?', [['Tüm gücümü kullanırım, bedeli ne olursa olsun', 'ele'], ['Onları bulana kadar durmam', 'mik'], ['Telsizi alır, herkesi birbirine bağlarım', 'dus'], ['Sapanımı kapar, ön safa geçerim', 'luc']]),
    K('Hangi şarkı seni anlatır?', [['Hüzünlü ama umutlu bir ezgi', 'wil'], ['Running Up That Hill', 'max'], ['Kendinden emin bir 80\'ler rock şarkısı', 'ste'], ['Sert bir punk şarkısı, kararlı ve hızlı', 'nan']]),
    K('En büyük gücün ne?', [['Sıradan olmayan bir yeteneğim var', 'ele'], ['Sadakatim. Arkadaşlarımı asla bırakmam', 'mik'], ['Zekâm ve mizahım', 'dus'], ['Soğukkanlılığım', 'luc']]),
    K('En büyük zaafın?', [['İçime kapanırım, duygularımı anlatamam', 'wil'], ['İnsanları kendimden uzaklaştırırım', 'max'], ['Bazen fazla havalıyım, sonra pişman olurum', 'ste'], ['Fazla inatçıyım, bir şeye takılınca bırakmam', 'nan']]),
    K('Bir silah seçmen gerekse?', [['Silaha ihtiyacım yok', 'ele'], ['Bir el feneri ve cesaret', 'mik'], ['Bir sürü kablo, telsiz ve dahice bir plan', 'dus'], ['Bir sapan', 'luc']]),
    K('Son soru: Baş Aşağı Dünya\'ya giden bir kapı açıldı. Sen?', [['İlk ben hissederim, onunla bağım var', 'wil'], ['Arkadaşlarım giriyorsa ben de girerim, korksam bile', 'max'], ['Çivili sopamı alır, çocukları arkama alırım', 'ste'], ['Silahı doldurur, gerçeği ortaya çıkarmaya giderim', 'nan']]),
  ],
  outcomes: [
    { key: 'ele', title: 'Eleven', color: '#7f1d1d', description: 'Sen Eleven\'sın. Az konuşursun, ama hissettiğin şey çoğu insanın söylediğinden fazladır. Hayat sana erken ve sert davrandı; yine de sevdiğin insanlar için her şeyi göze alırsın. Seni gerçekten tanıyanlar, gücünün asıl kaynağının yeteneğin değil kalbin olduğunu bilir. Bir de waffle\'a hayır diyemezsin.' },
    { key: 'mik', title: 'Mike Wheeler', color: '#1e3a8a', description: 'Sen Mike\'sın. Grubun lideri, oyunun yöneticisi, arkadaşlarının en sadık savunucususun. Bazen fazla duygusal ve inatçı olabilirsin, ama bir arkadaşın kaybolduysa onu bulana kadar uyumazsın. Senin için "arkadaşlar yalan söylemez" bir slogan değil, yaşam kuralı.' },
    { key: 'dus', title: 'Dustin Henderson', color: '#a16207', description: 'Sen Dustin\'sin. Komik, meraklı ve zekisin; bilimden, telsizlerden ve iyi bir espriden hoşlanırsın. Herkes korkarken bile bir şaka yapmayı ve bir çözüm bulmayı başarırsın. Grubun neşesi ve çoğu zaman da beyni sensin.' },
    { key: 'luc', title: 'Lucas Sinclair', color: '#3f6b4a', description: 'Sen Lucas\'sın. Gerçekçi, cesur ve şüphecisin; bir şeye inanmadan önce kanıt görmek istersin. Bu seni bazen grubun "olmaz" diyeni yapar, ama söz verdiğinde sonuna kadar yanında durursun. Sapanınla ön safta olan da çoğu zaman sensin.' },
    { key: 'wil', title: 'Will Byers', color: '#5a7189', description: 'Sen Will\'sin. Hassas, yaratıcı ve sanıldığından çok daha güçlüsün. Başkalarının göremediği şeyleri hissedersin ve dünyayı çizimlerinle anlatırsın. Yaşadıkların seni kırmak yerine derinleştirdi; arkadaşların için sen hep "Bilge Will"sin.' },
    { key: 'max', title: 'Max Mayfield', color: '#b45309', description: 'Sen Max\'sin. Kaykaylı, dobra ve rekabetçisin; atari salonundaki rekor tablosunda adın var. Dışarıya sert bir kabuk gösterirsin, çünkü kırılmayı sevmezsin. Ama bir kere güvendin mi, en zor anda bile arkadaşlarının yanında olursun.' },
    { key: 'ste', title: 'Steve Harrington', color: '#6b2f4f', description: 'Sen Steve\'sin. Okulun havalı çocuğuyken zamanla herkesin en sevdiği abi oldun. Biraz kendini beğenmiş görünebilirsin ve saçına fazla özen gösterirsin, ama çocukları korumak söz konusu olduğunda çivili sopanı alıp ilk sen öne çıkarsın.' },
    { key: 'nan', title: 'Nancy Wheeler', color: '#2b2633', description: 'Sen Nancy\'sin. Kararlı, hırslı ve gerçeğin peşini bırakmayan birisin. Gazetecilik ruhun seni hep bir sonraki ipucuna götürür; kimse sana inanmasa da araştırmaya devam edersin. Gerektiğinde silahı da sen doldurursun.' },
  ] }

// Şıklar hep aynı sırada olmasın (A hep Gryffindor gibi): her soruda farklı kaydır
for (const t of [hogwarts, stranger]) t.questions.forEach((q, i) => { const k = (i * 3) % q.options.length; q.options = [...q.options.slice(k), ...q.options.slice(0, k)] })

const TESTLER = [hogwarts, stranger]
let hata = 0
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', t.title, o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, JSON.stringify(say), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
if (!hata) require('fs').writeFileSync(__dirname + '/tr-testler-aralik-4.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
