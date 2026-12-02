// Türkçe dizi testleri (2 Aralık 2026): Eşref Rüya ve Kardeşlerim.
// Karakter bilgileri: yayıncı/haber sitelerindeki karakter tanıtımları (bkz. SUREC.md). Spoiler yok, kişilik odaklı.
// node scripts/tr-dizi-testleri-aralik.js -> tr-dizi-testleri-aralik.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

const esref = { title: 'Hangi Eşref Rüya Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Eşref Rüya karakterisin: Eşref, Nisan, Gürdal, Çiğdem, Müslüm, Faruk, Yakup Baba ya da Afra? 12 soruluk kişilik testiyle Yetimler\'in dünyasında yerini bul.',
  questions: [
    K('Bir sorunla karşılaştın. İlk ne yaparsın?', [['Kimseye söylemeden kendim hallederim', 'esr'], ['Önce kalbime sorarım', 'nis'], ['Düşünmeden dalarım, sonrası sonra', 'gur'], ['Kanıt toplarım, adım adım giderim', 'cig']]),
    K('Arkadaşların seni nasıl tarif eder?', [['Grubun vicdanı', 'mus'], ['Hesabı kitabı bilen akıllı', 'far'], ['Son sözü söyleyen', 'yak'], ['Asi ama yetenekli', 'afr']]),
    K('Hayatta en çok neye değer verirsin?', [['Sadakate', 'esr'], ['Sevgiye ve müziğe', 'nis'], ['Adalete', 'cig'], ['Aileme', 'mus']]),
    K('Bir akşam planı?', [['Kalabalık bir sofra, kahkaha, biraz da gösteriş', 'gur'], ['Sessiz bir masada sayılarla baş başa', 'far'], ['Çay, sohbet ve dinlemek', 'yak'], ['Moda haftası, sonra parti', 'afr']]),
    K('Seni en çok ne kızdırır?', [['Verilen sözün tutulmaması', 'esr'], ['Hayallerimin küçümsenmesi', 'nis'], ['Bana ve arkadaşlarıma sataşılması', 'gur'], ['Hesapsız davranan insanlar', 'far']]),
    K('En büyük zaafın?', [['Kurallara fazla bağlıyım', 'cig'], ['Geçmişteki hatalarım peşimi bırakmıyor', 'mus'], ['Kimseye tam güvenemem', 'yak'], ['Sorumluluktan kaçarım', 'afr']]),
    K('Bir ekipte hangi roldesin?', [['Lider, ama sessiz olanından', 'esr'], ['Herkesi dengeleyen ve dinleyen', 'mus'], ['Masanın başı, son karar benim', 'yak'], ['Takibi ve sorgulamayı yapan', 'cig']]),
    K('Sana bir hediye alınsa?', [['Bir gitar ya da plak', 'nis'], ['Son model bir araba', 'gur'], ['Muhasebe programı aboneliği, ciddiyim', 'far'], ['Tasarım bir elbise', 'afr']]),
    K('Bir sırrı nasıl saklarsın?', [['Mezara kadar götürürüm', 'esr'], ['Saklarım ama içim rahat etmez', 'mus'], ['Saklarım, ama doğru zamanda kullanırım', 'far'], ['Ağzımdan kaçabilir, kötü niyetle değil', 'afr']]),
    K('Aşk senin için ne?', [['Karanlıkta yanan tek ışık', 'nis'], ['Hayat kısa, tadını çıkar', 'gur'], ['Önce görev, sonra kalp', 'cig'], ['Aile kurmak, yuva', 'yak']]),
    K('Hangi mekân sana benziyor?', [['Boğaz kıyısında lüks bir otel', 'esr'], ['Küçük bir müzik barı', 'nis'], ['Emniyet müdürlüğünde bir masa', 'cig'], ['Eski bir kahvehane', 'mus']]),
    K('Son soru: hayat felsefen?', [['Ya hep ya hiç', 'gur'], ['Rakamlar yalan söylemez', 'far'], ['Sabır her kapıyı açar', 'yak'], ['Bir kere yaşıyoruz', 'afr']]),
  ],
  outcomes: [
    { key: 'esr', title: 'Eşref Tek', color: '#2b2633', description: 'Az konuşur, çok düşünürsün. Hayat seni erken sertleştirmiş ama içinde kaybolmamış bir yanın var. Sadakat senin için her şeyden önce gelir; sözünü verdiysen geri dönüşü yoktur. Güçlü görünürsün, ama seni gerçekten tanıyan az kişi içindeki yalnızlığı bilir.' },
    { key: 'nis', title: 'Nisan Akyol', color: '#b5576b', description: 'Hayallerinle ve müziğinle yaşarsın. Zorluklara rağmen hayata pozitif bakmayı bırakmazsın ve girdiğin her ortama bir ışık getirirsin. Kalbin büyük, cesaretin ondan da büyük. En karanlık yerlerde bile umudu bulan sensin.' },
    { key: 'gur', title: 'Gürdal Bozok', color: '#a3573a', description: 'Renkli, karizmatik ve cesursun; çevrende "deli" diye anılman boşuna değil. Arkadaşın için ateşe girersin, eğlenceyi ve hayatın tadını çıkarmayı seversin. Bazen düşünmeden hareket edersin ama kimse senin sadakatinden şüphe etmez.' },
    { key: 'cig', title: 'Çiğdem Serim', color: '#3b4f8c', description: 'Kararlı, disiplinli ve adalet tutkunu birisin. Bir hedef koyduysan sonuna kadar gidersin ve kanıt olmadan kimseyi suçlamazsın. Kurallara bağlılığın bazen seni katı gösterir, ama dürüstlüğün herkesin güvenini kazanır.' },
    { key: 'mus', title: 'Müslüm Çermik', color: '#6b5a3e', description: 'Sessiz, düşünceli ve grubun vicdanısın. Geçmişte yaptığın hatalarla yüzleşmekten kaçmaz, sevdiklerinle aranı düzeltmek için uğraşırsın. Herkesin dertleşmek için aradığı, tecrübesine güvendiği kişi sensin.' },
    { key: 'far', title: 'Faruk Sezeri', color: '#3f6b4a', description: 'Analitik zekân en büyük silahın. Herkes heyecanla hareket ederken sen hesap yapar, riskleri ölçer, sakin kalırsın. Dengeli ve dikkatli yapınla ekibin beyni sensin; rakamlar senin dilinde konuşur.' },
    { key: 'yak', title: 'Yakup Baba', color: '#5b4a3a', description: 'Az konuşur, çok düşünür ve son sözü daima sen söylersin. Sabır en büyük gücün; acele edenin kaybettiğini çok iyi bilirsin. Herkes sana saygı duyar, biraz da çekinir. Masanın başı senin yerin.' },
    { key: 'afr', title: 'Afra Akyol', color: '#c4648a', description: 'Güzel, yetenekli ve biraz asisin. Moda ve stil senin dünyan; kurallara uymak pek sana göre değil. Bazen sorumluluktan kaçarsın ama enerjin ve özgüvenin girdiğin her ortamı canlandırır.' },
  ] }

// Kardeşlerim: 6 sonuç, her soru 4 şık; kalıp {0,1,2,3},{4,5,0,1},{2,3,4,5} tekrar ediyor, her sonuç 8 kez
const kardes = { title: 'Hangi Kardeşlerim Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Kardeşlerim karakterisin: Kadir, Ömer, Asiye, Emel, Doruk ya da Şengül Hala? 12 soruda Eren ailesinin hangi üyesine benzediğini bul.',
  questions: [
    K('Ailende bir sorun çıktı. Ne yaparsın?', [['Yükü sırtlanır, herkesi korurum', 'kad'], ['Kardeşlerimi savunmak için öne atılırım', 'ome'], ['Kendi başıma bir çözüm bulurum', 'asi'], ['Sarılırım, herkes barışsın isterim', 'eme']]),
    K('Okulda nasıldın?', [['Sevdiğim için her şeyi göze alan', 'dor'], ['Herkesin ne yaptığını takip eden, biraz da kıskanan', 'sen'], ['Ders yerine kardeşlerimi düşünen', 'kad'], ['Haksızlığa asla susmayan', 'ome']]),
    K('En büyük gücün?', [['Kararlılık', 'asi'], ['Neşe', 'eme'], ['Sadakat', 'dor'], ['Kendime olan güven, belki fazlası', 'sen']]),
    K('Bir hafta sonu planı?', [['Ek işe giderim, para lazım', 'kad'], ['Arkadaşlarla buluşur, dertleşirim', 'ome'], ['Kitap ve kendi hedeflerim', 'asi'], ['Evde oyun, kahkaha', 'eme']]),
    K('Seni en çok ne üzer?', [['Sevdiğim insanın üzülmesi', 'dor'], ['Herkesin benden daha çok sahip olması', 'sen'], ['Kardeşlerime yetemediğimi hissetmek', 'kad'], ['Evlatlık olduğum için farklı görülmek', 'ome']]),
    K('Bir sırrı nasıl saklarsın?', [['Saklarım, kendi mücadelemi yalnız veririm', 'asi'], ['Saklayamam, yüzümden anlaşılır', 'eme'], ['Sevdiğim için saklarım', 'dor'], ['Saklarım, ama işime yararsa kullanırım', 'sen']]),
    K('İnsanlar sende ilk neyi fark eder?', [['Yorgun ama güven veren duruşumu', 'kad'], ['Cesaretimi', 'ome'], ['Güçlü bakışlarımı', 'asi'], ['Gülümsememi', 'eme']]),
    K('Aşk senin için ne?', [['Her şeyi göze almak', 'dor'], ['Doğru eşleşme, doğru aile', 'sen'], ['Ailemden sonra gelir', 'kad'], ['Güvenebileceğim tek bir kişi', 'ome']]),
    K('Hangi söz sana daha yakın?', [['Ben başarırım, kimseye muhtaç değilim', 'asi'], ['Abilerim yanımdaysa korkmam', 'eme'], ['Sevgi her duvarı aşar', 'dor'], ['Elalem ne der?', 'sen']]),
    K('Zor bir günün sonunda?', [['Kimseye belli etmeden yatarım', 'kad'], ['Kardeşlerimle konuşurum', 'ome'], ['Daha çok çalışırım', 'asi'], ['En sevdiğim çizgi filmi açarım', 'eme']]),
    K('Para hakkında ne düşünürsün?', [['Sevdiklerimden önemli değil', 'dor'], ['Ne kadar çok o kadar iyi', 'sen'], ['Yetsin yeter, ev kirası ödensin', 'kad'], ['Adil paylaşılmalı', 'ome']]),
    K('Son soru: kardeş senin için ne demek?', [['Hayatımın amacı', 'asi'], ['Her şeyim', 'eme'], ['Sevdiğimin ailesi, benim de ailem', 'dor'], ['Bazen rakip, bazen müttefik', 'sen']]),
  ],
  outcomes: [
    { key: 'kad', title: 'Kadir Eren', color: '#3b4a5b', description: 'Ailenin yükünü genç yaşta omuzlarına alan sensin. Kardeşlerin için okulunu, hayallerini, rahatını feda etmekten çekinmezsin. Yorgun olsan da belli etmezsin; herkes sana güvenir, çünkü sen hep oradasın.' },
    { key: 'ome', title: 'Ömer Eren', color: '#3f6b4a', description: 'Cesur, dürüst ve haksızlığa asla susmayan birisin. Ailenin evlatlık oğlu olsan da kardeşlerini savunmakta kimse senin önüne geçemez. Kalbin büyük, bağlılığın ondan da büyük.' },
    { key: 'asi', title: 'Asiye Eren', color: '#8b2635', description: 'Güçlü, kararlı ve hırslısın. Zorluklar seni yıldırmaz, aksine daha çok çalışırsın. Kendi ayakların üzerinde durmak senin için her şeyden önemli; ama sevdiklerin için de sonuna kadar savaşırsın.' },
    { key: 'eme', title: 'Emel Eren', color: '#c48a9a', description: 'Ailenin en küçüğü, neşesi ve kalbi sensin. Sevgi dolu, sevimli ve uslusun; abilerinin sözünden çıkmazsın. Senin bir gülümsemen evdeki en gergin havayı bile yumuşatır.' },
    { key: 'dor', title: 'Doruk', color: '#5a7189', description: 'Sevdiğin insan için her şeyi göze alırsın. Sadakatin ve bağlılığınla tanınırsın; ailen ne derse desin, kalbinin sesini dinlersin. Senin için sevgi, en yüksek duvarları bile aşmaya yeter.' },
    { key: 'sen', title: 'Şengül Hala', color: '#a3824a', description: 'Gururlu, hırslı ve biraz da elalemin ne diyeceğine takılan birisin. Herkesin ne yaptığını bilir, kimin neye sahip olduğunu hemen fark edersin. Dizinin en çok konuşulan karakterlerinden biri olman da tesadüf değil.' },
  ] }

const TESTLER = [esref, kardes]
let hata = 0
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', t.title, o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, JSON.stringify(say), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
if (!hata) require('fs').writeFileSync(__dirname + '/tr-dizi-testleri-aralik.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
