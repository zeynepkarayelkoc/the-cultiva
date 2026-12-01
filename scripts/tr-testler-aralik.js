// Türkçe testler (Aralık 2026): ruh eşi, meslek (RIASEC), genel kültür.
// node scripts/tr-testler-aralik.js -> tr-testler-aralik.json
const K = (text, pairs, hint = '') => ({ text, hint, options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })
const S = (text, hint, explanation, opts, d) => ({ text, hint, explanation, options: opts.map((t, i) => ({ text: t, is_correct: i === d })) })

/* ---------- 1. Ruh eşi testi ---------- */
const ruhEsi = { title: 'Ruh Eşi Testi: Ruh Eşin Nasıl Biri?', lang: 'tr', type: 'kisilik', category: 'yasam', published: true,
  description: 'Ruh eşi testi: 10 soruda ilişkide neye ihtiyaç duyduğunu ve sana en çok kimin iyi geleceğini bul. Yol arkadaşı mı, sığınak mı, fikir ortağı mı?',
  questions: [
    K('İdeal bir ilk buluşma hangisi?', [['Son dakika planlanmış bir şehir dışı kaçamağı', 'mac'], ['Sessiz bir kafede saatlerce sohbet', 'sig'], ['Bir sergi, ardından uzun bir tartışma', 'fik'], ['Mum ışığında akşam yemeği', 'rom']]),
    K('Kötü bir gün geçirdin. Partnerinden ne beklersin?', [['Beni güldürsün, kafamı dağıtsın', 'nes'], ['Hiç soru sormadan sarılsın', 'sig'], ['Sorunu çözmek için hemen harekete geçsin', 'day'], ['Arabaya atlayıp beni bir yere götürsün', 'mac']]),
    K('Seni en çok ne etkiler?', [['Zekâ ve merak', 'fik'], ['Küçük, düşünceli jestler', 'rom'], ['Güven veren bir duruş', 'day'], ['Kahkahası', 'nes']]),
    K('Bir ilişkide en çok neyden korkarsın?', [['Rutine dönüşmesinden', 'mac'], ['Konuşacak bir şeyimiz kalmamasından', 'fik'], ['Tutkunun bitmesinden', 'rom'], ['Güvensiz hissetmekten', 'sig']]),
    K('Hafta sonu planın?', [['Arkadaşlarla kalabalık bir sofra', 'nes'], ['Evde film, battaniye, yemek', 'sig'], ['Ertelediğimiz işleri birlikte halletmek', 'day'], ['Yeni bir şehir, yeni bir rota', 'mac']]),
    K('Tartıştığınızda ne olur?', [['Konuyu sonuna kadar konuşuruz', 'fik'], ['Biri espri yapar, gerginlik dağılır', 'nes'], ['Barışmak için büyük bir jest yaparım', 'rom'], ['Sakinleşip mantıklı bir çözüm buluruz', 'day']]),
    K('Hangi hediye seni daha çok mutlu eder?', [['El yazısıyla yazılmış bir mektup', 'rom'], ['Uçak bileti', 'mac'], ['Konuştuğumuz o kitap', 'fik'], ['Tam ihtiyacım olan, pratik bir şey', 'day']]),
    K('Arkadaşların seni nasıl tarif eder?', [['Hep bir sonraki maceranın peşinde', 'mac'], ['Duygusal, biraz da hayalperest', 'rom'], ['Ortamın neşesi', 'nes'], ['Sakin ve güvenilir', 'sig']]),
    K('Uzun bir ilişkide en önemli şey?', [['Birlikte büyümek ve öğrenmek', 'fik'], ['Sadakat ve huzur', 'sig'], ['Birlikte gülebilmek', 'nes'], ['Sorumluluğu paylaşmak', 'day']]),
    K('Son soru: aşk senin için ne?', [['Bir yolculuk', 'mac'], ['Bir ev', 'sig'], ['Bir şiir', 'rom'], ['Bir oyun', 'nes']]),
  ],
  outcomes: [
    { key: 'mac', title: 'Yol Arkadaşı', color: '#b5562a', description: 'Senin ruh eşin hayatı seninle birlikte keşfetmek isteyen biri. Spontane, meraklı ve "hadi gidelim" demeye her an hazır. Rutin seni boğar; yanında büyümeye ve yeni yerlere açık birine ihtiyacın var. Dikkat etmen gereken tek şey: macera kadar dinlenmeye de yer açmak.' },
    { key: 'sig', title: 'Sığınak', color: '#4f6b5a', description: 'Senin ruh eşin yanında kendini güvende hissettiğin biri. Gösterişten çok sadakati, büyük sözlerden çok tutarlılığı önemsiyorsun. Kötü bir günde kapıyı açtığında seni anlayan, soru sormadan sarılan biri. Senin için aşk, eve dönmek gibi.' },
    { key: 'fik', title: 'Fikir Ortağı', color: '#3b4f8c', description: 'Senin ruh eşin seninle gece yarısına kadar konuşabilen biri. Zekâ ve merak seni çekiyor; birlikte okumak, tartışmak, düşünmek istiyorsun. İlişkinin canlı kalması için konuşacak bir şeyinizin hep olması gerekiyor. İyi haber: doğru kişiyle bu hiç bitmez.' },
    { key: 'rom', title: 'Romantik', color: '#8b2635', description: 'Senin ruh eşin duygularını göstermekten çekinmeyen biri. Küçük jestler, mektuplar, unutulmayan anlar senin dilin. Tutku senin için ilişkinin yakıtı. Sadece şunu unutma: en romantik hikâyelerde bile sıradan günler vardır ve onlar da güzeldir.' },
    { key: 'nes', title: 'Neşe Kaynağı', color: '#c99a16', description: 'Senin ruh eşin seni güldüren biri. Hayatı fazla ciddiye almayan, zor anları bir espriyle hafifletebilen, kalabalık sofraları seven biri. Birlikte gülebilmek senin için her şeyden önemli. Ama derin konuşmalara da yer açmayı unutma.' },
    { key: 'day', title: 'Dayanak', color: '#5b6770', description: 'Senin ruh eşin sözünün arkasında duran, sorumluluk alan biri. Sorunlardan kaçmayan, birlikte plan yapan, hayatın yükünü paylaşan bir partner arıyorsun. Romantizmi sözlerden çok davranışlarda görüyorsun. Bu da en sağlam ilişkilerin temeli.' },
  ] }

/* ---------- 2. Meslek testi (Holland RIASEC) ---------- */
const RI = ['ger', 'ara', 'san', 'sos', 'gir', 'gel']
const MESLEK_SORULAR = [
  ['Bir hafta sonu boş vaktin olsa ne yapmak istersin?', { ger: 'Bir şeyi tamir etmek ya da bahçede çalışmak', ara: 'Merak ettiğim bir konuyu derinlemesine araştırmak', san: 'Resim yapmak, yazmak ya da müzikle uğraşmak', sos: 'Bir arkadaşıma yardım etmek ya da gönüllü olmak', gir: 'Küçük bir iş fikri üzerinde çalışmak', gel: 'Evi ve dosyalarımı düzene sokmak' }],
  ['Okulda en sevdiğin ders hangisiydi?', { ger: 'Beden eğitimi ya da teknoloji-tasarım', ara: 'Fizik, kimya ya da biyoloji', san: 'Edebiyat, resim ya da müzik', sos: 'Rehberlik ya da sosyal bilgiler', gir: 'Münazara ya da kulüp faaliyetleri', gel: 'Matematik ve muhasebe' }],
  ['Bir ekipte hangi rolü üstlenirsin?', { ger: 'İşin pratik kısmını yapan', ara: 'Veriyi inceleyip analiz eden', san: 'Yeni fikirler üreten', sos: 'Ekibi bir arada tutan, dinleyen', gir: 'Liderliği alan, kararı veren', gel: 'Planı, takvimi ve detayları takip eden' }],
  ['Hangi cümle seni daha iyi anlatır?', { ger: 'Ellerimle somut bir şey üretmeyi severim', ara: 'Bir şeyin neden öyle olduğunu anlamadan duramam', san: 'Kurallar bana dar gelir, kendi yolumu bulurum', sos: 'İnsanlara faydalı olmak beni mutlu eder', gir: 'İkna etmekte ve risk almakta iyiyimdir', gel: 'Düzenli ve dikkatli çalışırım, hata yapmam' }],
  ['Hangi ortamda çalışmak istersin?', { ger: 'Atölyede, şantiyede ya da açık havada', ara: 'Laboratuvarda ya da sessiz bir ofiste', san: 'Bir stüdyoda, esnek saatlerle', sos: 'Okulda, hastanede ya da insanlarla dolu bir yerde', gir: 'Hızlı tempolu, rekabetçi bir şirkette', gel: 'Kuralları belli, düzenli bir kurumda' }],
  ['Hangi başarı seni daha çok gururlandırır?', { ger: 'Kendi yaptığım bir mobilyanın yıllarca kullanılması', ara: 'Kimsenin çözemediği bir problemi çözmek', san: 'Yaptığım bir işin insanları etkilemesi', sos: 'Birinin hayatında fark yaratmak', gir: 'Kendi şirketimi büyütmek', gel: 'Karmaşık bir sistemi kusursuz işler hale getirmek' }],
  ['Hangi kitabı alırdın?', { ger: 'Kendin yap rehberi', ara: 'Popüler bilim kitabı', san: 'Bir roman ya da şiir kitabı', sos: 'Psikoloji ya da iletişim üzerine bir kitap', gir: 'Ünlü bir girişimcinin biyografisi', gel: 'Kişisel finans ve verimlilik kitabı' }],
  ['Bir sorunla karşılaştığında ilk ne yaparsın?', { ger: 'Kolları sıvayıp denerim', ara: 'Önce bilgi toplar, araştırırım', san: 'Farklı, alışılmadık bir çözüm ararım', sos: 'Başkalarına danışır, birlikte konuşuruz', gir: 'Hemen karar verir, harekete geçerim', gel: 'Adım adım bir plan çıkarırım' }],
  ['Hangisi sana daha zor gelir?', { ger: 'Bütün gün masa başında oturmak', ara: 'Düşünmeden, yüzeysel iş yapmak', san: 'Her gün aynı şeyi tekrar etmek', sos: 'Yalnız, insanlarla hiç konuşmadan çalışmak', gir: 'Başkasının kararlarını sorgusuz uygulamak', gel: 'Belirsiz, plansız bir ortam' }],
  ['Arkadaşların sana en çok ne için gelir?', { ger: 'Bir şey bozulduğunda', ara: 'Bir şeyi merak ettiklerinde', san: 'Yaratıcı bir fikre ihtiyaç duyduklarında', sos: 'Dertleştiklerinde', gir: 'Bir iş fikrini tartışmak için', gel: 'Bir şeyi organize etmek için' }],
  ['Hangi uygulamayı daha çok kullanırsın?', { ger: 'Yol tarifi ve doğa yürüyüşü uygulamaları', ara: 'Bilgi, belgesel ve podcast uygulamaları', san: 'Fotoğraf, çizim ve müzik uygulamaları', sos: 'Mesajlaşma ve topluluk uygulamaları', gir: 'Borsa, haber ve iş ağı uygulamaları', gel: 'Takvim, yapılacaklar listesi ve bütçe uygulamaları' }],
  ['Son soru: 10 yıl sonra kendini nerede görüyorsun?', { ger: 'Kendi ellerimle bir şeyler inşa ederken', ara: 'Alanımda uzman olarak araştırma yaparken', san: 'Kendi eserlerimi üretirken', sos: 'İnsanlara yol gösterirken', gir: 'Bir ekibi ya da şirketi yönetirken', gel: 'Güvenilir, istikrarlı bir kurumda kilit bir rolde' }],
]
const meslek = { title: 'Hangi Meslek Bana Uygun? Meslek Testi', lang: 'tr', type: 'kisilik', category: 'rehber', published: true,
  description: 'Hangi meslek bana uygun testi: John Holland\'ın RIASEC modeline dayanan 12 soruyla ilgi alanı tipini bul ve sana uygun meslekleri gör. Kariyer danışmanlığının yerini tutmaz, ama iyi bir başlangıçtır.',
  questions: MESLEK_SORULAR.map(([text, map], qi) => {
    const pairs = RI.map(k => [map[k], k])
    const r = (qi * 5) % 6
    return K(text, [...pairs.slice(r), ...pairs.slice(0, r)])
  }),
  outcomes: [
    { key: 'ger', title: 'Gerçekçi (Uygulayıcı)', color: '#7a5a2a', description: 'Somut, elle tutulur işlerde mutlusun. Araçlarla, makinelerle, doğayla ya da bedeninle çalışmak sana iyi geliyor. Uygun meslekler: makine ve inşaat mühendisliği, mimarlık, elektrik teknisyenliği, pilotluk, veterinerlik, ziraat mühendisliği, aşçılık, fizyoterapi.' },
    { key: 'ara', title: 'Araştırmacı', color: '#3b4f8c', description: 'Merak senin motorun. Gözlemlemeyi, analiz etmeyi ve problemleri çözmeyi seviyorsun. Uygun meslekler: bilim insanı, yazılım mühendisi, veri analisti, hekim, eczacı, biyolog, akademisyen, ekonomist.' },
    { key: 'san', title: 'Sanatçı', color: '#8b2635', description: 'Yaratıcılık ve özgürlük senin için vazgeçilmez. Kuralları zorlamayı, yeni bir şey üretmeyi seviyorsun. Uygun meslekler: grafik tasarımcı, yazar, editör, mimar, fotoğrafçı, müzisyen, oyuncu, reklam yaratıcısı, iç mimar.' },
    { key: 'sos', title: 'Sosyal', color: '#3f7f8c', description: 'İnsanlara yardım etmek, öğretmek ve onları dinlemek sana anlam veriyor. Uygun meslekler: öğretmen, psikolog, psikolojik danışman, hemşire, sosyal hizmet uzmanı, insan kaynakları uzmanı, fizyoterapist, diyetisyen.' },
    { key: 'gir', title: 'Girişimci', color: '#b5734a', description: 'İkna etmeyi, yönetmeyi ve risk almayı seviyorsun. Hedef koymak ve ekipleri harekete geçirmek senin alanın. Uygun meslekler: girişimci, yönetici, satış ve pazarlama uzmanı, avukat, siyaset bilimci, emlak danışmanı, proje yöneticisi.' },
    { key: 'gel', title: 'Geleneksel (Düzenleyici)', color: '#5b6770', description: 'Düzen, netlik ve doğruluk sana güven veriyor. Verilerle, sistemlerle ve kurallarla çalışmakta çok iyisin. Uygun meslekler: muhasebeci, mali müşavir, bankacı, aktüer, denetçi, lojistik uzmanı, idari işler yöneticisi, kütüphaneci.' },
  ] }

/* ---------- 3. Genel kültür testi ---------- */
const genel = { title: 'Genel Kültür Testi: 15 Soruda Ne Kadar Bilgilisin?', lang: 'tr', type: 'bilgi', category: 'yasam', published: true,
  description: 'Genel kültür testi: tarih, coğrafya, bilim, sanat ve edebiyattan 15 soru. Kolaydan zora sıralı sorularla genel kültürünü ölç, her cevabın açıklamasını oku.',
  questions: [
    S('Türkiye Cumhuriyeti hangi yıl ilan edildi?', 'Ekim ayında', 'Cumhuriyet 29 Ekim 1923\'te ilan edildi.', ['1920', '1923', '1924', '1919'], 1),
    S('Dünyanın en büyük okyanusu hangisidir?', 'Asya ile Amerika arasında', 'Büyük Okyanus (Pasifik), Dünya yüzeyinin yaklaşık üçte birini kaplar.', ['Atlas Okyanusu', 'Hint Okyanusu', 'Büyük Okyanus', 'Arktik Okyanusu'], 2),
    S('Suyun kimyasal formülü nedir?', 'İki hidrojen, bir oksijen', 'Su, iki hidrojen ve bir oksijen atomundan oluşur: H2O.', ['H2O', 'CO2', 'O2', 'H2O2'], 0),
    S('"Suç ve Ceza" romanının yazarı kimdir?', 'Rus edebiyatı', 'Suç ve Ceza, Fyodor Dostoyevski\'nin 1866\'da yayımlanan romanıdır.', ['Lev Tolstoy', 'Anton Çehov', 'Ivan Turgenyev', 'Fyodor Dostoyevski'], 3),
    S('Güneş Sistemi\'ndeki en büyük gezegen hangisidir?', 'Bir gaz devi', 'Jüpiter, Güneş Sistemi\'nin en büyük gezegenidir.', ['Satürn', 'Jüpiter', 'Neptün', 'Dünya'], 1),
    S('İstanbul hangi yıl fethedildi?', 'Fatih Sultan Mehmet', 'İstanbul, 29 Mayıs 1453\'te Fatih Sultan Mehmet tarafından fethedildi.', ['1453', '1071', '1299', '1517'], 0),
    S('Mona Lisa tablosu hangi müzede sergilenmektedir?', 'Paris', 'Leonardo da Vinci\'nin Mona Lisa\'sı Paris\'teki Louvre Müzesi\'ndedir.', ['British Museum', 'Prado', 'Uffizi', 'Louvre'], 3),
    S('İnsan vücudundaki en büyük organ hangisidir?', 'Dışarıdan görünür', 'Deri, yüzey alanı ve ağırlığıyla insan vücudunun en büyük organıdır.', ['Karaciğer', 'Akciğer', 'Deri', 'Beyin'], 2),
    S('Türkiye\'nin en uzun nehri hangisidir?', 'Tamamı Türkiye sınırları içinde', 'Kızılırmak, yaklaşık 1.355 km ile tamamı Türkiye\'de olan en uzun nehirdir.', ['Fırat', 'Kızılırmak', 'Sakarya', 'Dicle'], 1),
    S('İstiklal Marşı\'nın şairi kimdir?', 'Safahat', 'İstiklal Marşı\'nı Mehmet Akif Ersoy yazdı; 12 Mart 1921\'de TBMM\'de kabul edildi.', ['Mehmet Akif Ersoy', 'Namık Kemal', 'Ziya Gökalp', 'Tevfik Fikret'], 0),
    S('Işık hızı saniyede yaklaşık kaç kilometredir?', 'Altı basamaklı bir sayı', 'Işık boşlukta saniyede yaklaşık 300.000 km (299.792 km) yol alır.', ['30.000 km', '3.000 km', '3.000.000 km', '300.000 km'], 3),
    S('"Yıldızlı Gece" tablosunu hangi ressam yaptı?', 'Hollandalı, post-empresyonist', 'Yıldızlı Gece, Vincent van Gogh\'un 1889\'da Saint-Rémy\'de yaptığı tablodur.', ['Claude Monet', 'Vincent van Gogh', 'Paul Cézanne', 'Edvard Munch'], 1),
    S('Avustralya\'nın başkenti neresidir?', 'Sydney değil', 'Avustralya\'nın başkenti Canberra\'dır. Sydney ve Melbourne daha büyük olsa da başkent değildir.', ['Sydney', 'Melbourne', 'Canberra', 'Perth'], 2),
    S('Periyodik tabloda "Fe" sembolü hangi elementi gösterir?', 'Latince ferrum', 'Fe, Latince ferrum kelimesinden gelir ve demiri gösterir.', ['Flor', 'Fosfor', 'Fermiyum', 'Demir'], 3),
    S('Malazgirt Savaşı hangi yıl yapıldı?', 'Anadolu\'nun kapıları', 'Malazgirt Savaşı 1071\'de Sultan Alparslan komutasındaki Selçuklular ile Bizans arasında yapıldı.', ['1071', '1176', '1243', '1038'], 0),
  ],
  outcomes: [
    { min_correct: 14, title: 'Ayaklı Ansiklopedi', color: '#8b2635', description: 'Neredeyse kusursuz. Tarihten bilime, sanattan coğrafyaya her alanda sağlam bir bilgin var. Bilgi yarışmalarında seni takımına almak isteyen çok olur.' },
    { min_correct: 10, title: 'Genel Kültürü Güçlü', color: '#b5734a', description: 'Çok iyi bir sonuç. Temel konulara hâkimsin, birkaç ayrıntı kaçtı o kadar. Sanat testlerimizle bir adım daha ileri gidebilirsin.' },
    { min_correct: 6, title: 'Ortalamanın Üstünde', color: '#9a6b1f', description: 'Fena değil. Bildiğin konular sağlam, bazı alanlarda boşluklar var. Açıklamaları okumak bile genel kültürüne bir şeyler katacaktır.' },
    { min_correct: 0, title: 'Keşfedilecek Çok Şey Var', color: '#7d7264', description: 'Bu sefer olmadı ama bu iyi bir haber: öğrenecek çok şey var. Açıklamalara göz at ve testi bir hafta sonra tekrar dene.' },
  ] }

const TESTLER = [ruhEsi, meslek, genel]
let hata = 0
for (const t of TESTLER) {
  if (t.type === 'kisilik') {
    const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
    for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', o.outcome_key) } else say[o.outcome_key]++ }
    console.log(t.title, JSON.stringify(say))
  } else console.log(t.title, t.questions.map(q => q.options.findIndex(o => o.is_correct)).join(''))
  if (/—/.test(JSON.stringify(t))) { hata++; console.log('EM DASH') }
}
if (!hata) require('fs').writeFileSync(__dirname + '/tr-testler-aralik.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
