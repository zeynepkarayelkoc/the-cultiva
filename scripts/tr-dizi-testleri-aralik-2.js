// Türkçe dizi testleri (3 Aralık 2026): Ezel ve Yeraltı.
// Seçim: Keyword Planner (Türkiye) "hangi ezel karakterisin" 100-1K, sabit; "hangi yeraltı karakterisin" 100-1K, son 3 ayda +%900.
// Rakipler: onedio (yalnızca "ne kadar Eyşan'sın"), socialappbuilder gibi zayıf test siteleri; Yeraltı için hiç test yok.
// Karakter bilgileri: Ezel için en.wikipedia "Ezel (TV series)"; Yeraltı için dizifilmrehberi.com ve haberturk.com karakter tanıtımları.
// Spoiler yok, kişilik odaklı. Yeraltı hâlâ yayında; tanıtımlardaki temel özelliklere bağlı kalındı.
// node scripts/tr-dizi-testleri-aralik-2.js -> tr-dizi-testleri-aralik-2.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

// 6 sonuç, her soru 4 şık; kalıp {0,1,2,3},{4,5,0,1},{2,3,4,5} tekrar ediyor, her sonuç 8 kez
const ezel = { title: 'Hangi Ezel Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Ezel karakterisin: Ezel, Eyşan, Cengiz, Ramiz Dayı, Kerpeten Ali ya da Kenan Birkan? 12 soruluk kişilik testiyle ihanetin, intikamın ve sadakatin dizisinde yerini bul.',
  questions: [
    K('Biri sana büyük bir haksızlık yaptı. Ne yaparsın?', [['Unutmam. Sabırla beklerim, zamanı gelince hesabını sorarım', 'eze'], ['İçim yanar ama susarım, belki benim de suçum vardır', 'eys'], ['Hemen karşılık veririm, beklemek bana göre değil', 'cen'], ['Önce kim olduğuna, kimin adamı olduğuna bakarım', 'ram']]),
    K('Arkadaşların seni nasıl tarif eder?', [['Sert görünür ama sözünün eridir', 'ali'], ['Kimse aklından geçeni okuyamaz', 'ken'], ['Bir bakışta karşısındakini çözer', 'eze'], ['Ne düşündüğünü hiç belli etmez, ama hep bir planı vardır', 'eys']]),
    K('Seni en çok ne korkutur?', [['Sevdiğim insanı başkasına kaptırmak', 'cen'], ['Yetiştirdiğim insanların bana sırt çevirmesi', 'ram'], ['Babama verdiğim sözü tutamamak', 'ali'], ['Kontrolü kaybetmek', 'ken']]),
    K('Bir masada kâğıt oynuyorsun. Nasıl bir oyuncusun?', [['Kartlara değil, insanların yüzüne bakarım', 'eze'], ['Blöf yaparım, hem de çok iyi', 'eys'], ['Kaybedince masayı devirebilirim', 'cen'], ['Oynamam, oynayanları izlerim', 'ram']]),
    K('Hayatta en çok neye değer verirsin?', [['Sadakate. Bir kere yanındaysam hep yanındayım', 'ali'], ['Güce. Gerisi teferruat', 'ken'], ['Adalete, ama mahkemelerinkine değil', 'eze'], ['Aileme. Kardeşim için her şeyi yaparım', 'eys']]),
    K('Bir sırrın ortaya çıkmak üzere. Ne yaparsın?', [['Panikler, ne pahasına olursa olsun saklamaya çalışırım', 'cen'], ['Sırrı bilen herkesi tek tek düşünür, sakin kalırım', 'ram'], ['Kendim söylerim, başkasının ağzından çıkmasın', 'ali'], ['O sırrın kime ne kadar zarar vereceğini hesaplarım', 'ken']]),
    K('Seni değiştiren şey ne oldu?', [['Bir ihanet. Eski ben o gün öldü', 'eze'], ['Verdiğim zor bir karar. Hâlâ bedelini ödüyorum', 'eys'], ['Hiçbir şey. Hep aynı insanım, sadece daha çok şeyim var', 'cen'], ['Yıllar. Hapishane de, dışarısı da insana sabrı öğretiyor', 'ram']]),
    K('Bir ekipte hangi roldesin?', [['Sahada olan, işi bitiren', 'ali'], ['Ekibi kuran ama hiç görünmeyen', 'ken'], ['Planı yapan ve herkesi bir satranç taşı gibi yerleştiren', 'eze'], ['Kimsenin şüphelenmediği, en kritik işi yapan', 'eys']]),
    K('Aşk senin için ne?', [['Takıntı. Bir kere sevdim mi bırakamam', 'cen'], ['Gençlikte kaybedilen ve hiç geri gelmeyen bir şey', 'ram'], ['Yuva. Bir aile kurup sakin bir hayat', 'ali'], ['Zaaf. Rakiplerimin kullanabileceği bir kapı', 'ken']]),
    K('Hangi mekân sana benziyor?', [['Gece yarısı bir kumarhane', 'eze'], ['Bir otelin kalabalık lobisi, herkes beni görüyor ama kimse tanımıyor', 'eys'], ['Kendi adımı taşıyan lüks bir otel', 'cen'], ['Bahçesinde çay demlenen eski bir köşk', 'ram']]),
    K('Bir hatanı nasıl telafi edersin?', [['Yüzleşirim, bedelini öderim', 'ali'], ['Etmem. Hata yapmam, yapsam da kimse bilmez', 'ken'], ['Geç de olsa doğruyu ortaya çıkarırım', 'eze'], ['Yıllarca içimde taşırım, bir gün affedilmeyi umarım', 'eys']]),
    K('Son soru: hayat felsefen?', [['Ya benimsin ya kimsenin', 'cen'], ['Satranç gibi oyna, on hamle sonrasını düşün', 'ram'], ['Büyük adam ol, ama adam kal', 'ali'], ['Herkesin bir fiyatı vardır', 'ken']]),
  ],
  outcomes: [
    { key: 'eze', title: 'Ezel Bayraktar', color: '#2b2633', description: 'Sen Ezel\'sin. Hayat sana en ağır dersi en sevdiklerinin eliyle verdi, ama sen yıkılmak yerine yeniden doğdun. Sabırlısın, karşındakini bir bakışta okursun ve hiçbir hamleni şansa bırakmazsın. İçindeki eski, saf genç hâlâ bir yerlerde duruyor; seni gerçekten tanıyanlar onu görebilir.' },
    { key: 'eys', title: 'Eyşan Tezcan', color: '#8b2635', description: 'Sen Eyşan\'sın. Gizemli, zeki ve ne düşündüğünü kimseye belli etmeyen birisin. Hayatında öyle bir karar verdin ki bedelini yıllarca ödedin; ama o kararı sevdiğin biri için verdin. İnsanlar seni çözdüğünü sanır, oysa sen her zaman bir adım öndesin.' },
    { key: 'cen', title: 'Cengiz Atay', color: '#5b4a3a', description: 'Sen Cengiz\'sin. Hırslı, tutkulu ve istediğini almak için çok uzağa gidebilen birisin. Sevdiğinde yarım sevmezsin, kıskançlığın da öyle. Dışarıdan her şeye sahip gibi görünürsün, ama içinde hep bir eksiklik, hep bir "ya kaybedersem" korkusu vardır.' },
    { key: 'ram', title: 'Ramiz Dayı', color: '#3f6b4a', description: 'Sen Ramiz Dayı\'sın. Az konuşur, çok bilirsin. Yılların sana öğrettiği en büyük şey sabır; acele edenin kaybettiğini herkesten iyi bilirsin. Etrafındakileri oğlun gibi kollar, ama oyunun büyüğünü de hiç gözden kaçırmazsın. Senin bir cümlen, başkalarının bir saatlik nutkundan ağır basar.' },
    { key: 'ali', title: 'Kerpeten Ali', color: '#a3573a', description: 'Sen Ali\'sin. Sert görünürsün, ama altında vicdanı ağır, sadakati sağlam bir adam var. Babana verdiğin "büyük adam olma" sözü hep aklında; yanlış yollara saptığın da oldu, ama hatalarınla yüzleşmekten kaçmadın. Bir kere birinin yanında durdun mu, sonuna kadar durursun.' },
    { key: 'ken', title: 'Kenan Birkan', color: '#3b4a5b', description: 'Sen Kenan Birkan\'sın. Soğukkanlı, hesapçı ve gücün dilini çok iyi bilen birisin. Masada oturanlar senin varlığını hissetse de nerede durduğunu kimse tam olarak bilemez. Duygularını bir zaaf olarak görürsün ve kimseye o kapıyı aralamazsın.' },
  ] }

const yeralti = { title: 'Hangi Yeraltı Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Yeraltı karakterisin: Haydar Ali, Ceylan, Bozo, Sultan, Yılmaz ya da Gülsüm Ana? NOW\'ın sevilen dizisi için 12 soruluk kişilik testi. İstanbul\'un yeraltı dünyasında hangisine benziyorsun?',
  questions: [
    K('Sevdiğin birine zarar verildi. İlk ne yaparsın?', [['Kimseye sormadan kendi yöntemimle hesap sorarım', 'hay'], ['Önce onun yanına koşarım, gerisini sonra düşünürüm', 'cey'], ['Adamlarımı toplar, bir plan yaparım', 'boz'], ['Kimin neyle bağlantılı olduğunu ortaya çıkarırım', 'sul']]),
    K('Arkadaşların seni nasıl tarif eder?', [['Sessiz, dikkatli, her şeyi not eden biri', 'yil'], ['Herkesin annesi; kapısı herkese açık', 'gul'], ['Az konuşan, ama gerekince ortalığı yıkan', 'hay'], ['Kalbiyle yaşayan, duygularını saklayamayan', 'cey']]),
    K('Hayatta en çok neye değer verirsin?', [['Saygıya. İnsanlar sözüme bakmalı', 'boz'], ['Düzene. Hesap kitap tutmalı', 'sul'], ['Adalete, ama işini sessizce yapan adalete', 'yil'], ['Çocuklarıma ve evime', 'gul']]),
    K('En büyük zaafın ne?', [['Kardeşim. Ona bir şey olursa kendimi kaybederim', 'hay'], ['İlk görüşte bağlanırım, sonra da kopamam', 'cey'], ['Gururum. Geri adım atmak bana zor gelir', 'boz'], ['Her şeyi kontrol etmek isterim, yorulurum', 'sul']]),
    K('Bir ekipte hangi roldesin?', [['Perde arkasında bilgi toplayan', 'yil'], ['Herkesi doyuran, toparlayan, kızınca da susturan', 'gul'], ['Ön safta, ilk giren son çıkan', 'hay'], ['Ekibin moralini, insan tarafını düşünen', 'cey']]),
    K('Babanın, ağabeyinin ya da bir büyüğünün yerine geçmen gerekti. Ne yaparsın?', [['Koltuğa otururum, artık sözü ben söylerim', 'boz'], ['Kimse görmeden defterleri, parayı ben toparlarım', 'sul'], ['Gölgede kalırım, ama her şeyden haberim olur', 'yil'], ['Hepsini bir arada tutmak için kendimi feda ederim', 'gul']]),
    K('Bir akşam planı?', [['Antrenman, sonra sessiz bir yürüyüş', 'hay'], ['Sevdiğim biriyle uzun bir sohbet', 'cey'], ['Kalabalık bir masa, ben başta', 'boz'], ['Evde sakin bir akşam, yarının hesapları', 'sul']]),
    K('Güvendiğin biri sana yalan söyledi. Tepkin?', [['Dosyasını açarım; neden söylediğini bulana kadar bırakmam', 'yil'], ['Kırılırım ama kapıyı kapatmam, evladım sonuçta', 'gul'], ['Bir daha yüzüne bakmam', 'hay'], ['Ağlarım, kızarım, sonra yine affederim', 'cey']]),
    K('İnsanlar sende ilk neyi fark eder?', [['Otoritemi. Girdiğim yerde ses kesilir', 'boz'], ['Ciddiyetimi. Lafı dolandırmam', 'sul'], ['Sakinliğimi. Ne düşündüğüm belli olmaz', 'yil'], ['Sıcaklığımı. Kimse benden aç ayrılmaz', 'gul']]),
    K('Para senin için ne?', [['Gerekli bir şey, ama asıl mesele hesaplaşma', 'hay'], ['Önemli değil, sevdiğim insan yanımdaysa yeter', 'cey'], ['Güç demek. Güç de saygı demek', 'boz'], ['Kuruşu kuruşuna takip edilmesi gereken bir şey', 'sul']]),
    K('Hangi söz sana daha yakın?', [['Bilgi, en keskin silahtır', 'yil'], ['Ana yüreği her şeyi taşır', 'gul'], ['Geçmiş unutulmaz, sadece beklenir', 'hay'], ['Kalp ne derse o', 'cey']]),
    K('Son soru: İstanbul\'un yeraltı dünyasında nerede durursun?', [['Tepede. Bu şehirde benim sözüm geçer', 'boz'], ['Perdenin arkasında. Parayı ben yönetirim', 'sul'], ['Karşı tarafta. Onları içeriden izlerim', 'yil'], ['Evde. Ama o evden çıkan herkes benim sözümü dinler', 'gul']]),
  ],
  outcomes: [
    { key: 'hay', title: 'Haydar Ali', color: '#2b2633', description: 'Sen Haydar Ali\'sin. Geçmişin sana ağır bir yük bıraktı, ama sen o yükü güce çevirdin. Az konuşur, çok hissedersin; gerektiğinde de kimse önünde duramaz. Dışarıdan taş gibi görünürsün, ama en büyük zaafın sevdiklerin. Özellikle de kardeşin.' },
    { key: 'cey', title: 'Ceylan', color: '#b5576b', description: 'Sen Ceylan\'sın. Kalbinle yaşarsın ve bağlandığın insandan kolay kolay vazgeçmezsin. Duyguların yüzünden okunur; bunu bir zayıflık sananlar yanılır, çünkü senin sevgin en sert insanları bile değiştirebilir. Karanlık bir dünyada en parlak yüz sensin.' },
    { key: 'boz', title: 'Bozo', color: '#5b4a3a', description: 'Sen Bozo\'sun. Doğuştan lidersin; girdiğin yerde ses kesilir. Zekân ve özgüvenin sayesinde zor bir mirası omuzlarına aldın ve "Baba" koltuğuna oturdun. Gururun bazen en büyük düşmanın olabilir, ama kimse senin karizmanı inkâr edemez.' },
    { key: 'sul', title: 'Sultan', color: '#8b2635', description: 'Sen Sultan\'sın. Herkes güç gösterisi yaparken sen sessizce hesapları tutarsın. Sorumluluk erken geldi, ama sen ondan kaçmadın; ailenin düzeni büyük ölçüde senin omuzlarında. Disiplinli, dikkatli ve sanıldığından çok daha güçlüsün.' },
    { key: 'yil', title: 'Yılmaz', color: '#3b4a5b', description: 'Sen Yılmaz\'sın. Sakin, dikkatli ve sabırlısın. Herkes konuşurken sen dinler, not alır, bağlantıları kurarsın. Bilginin en keskin silah olduğunu bilirsin ve kime güveneceğini çok iyi seçersin. Senin oyunun gürültüsüz ama etkili.' },
    { key: 'gul', title: 'Gülsüm Ana', color: '#a3824a', description: 'Sen Gülsüm Ana\'sın. Evin direği, sofranın başı, herkesin sığındığı limansın. Hayatını çocuklarına adadın ve onlar için her şeyi göze alırsın. Şefkatin büyük, ama sözün de bir o kadar ağır; kızdığında en sert adamlar bile başını eğer.' },
  ] }

const TESTLER = [ezel, yeralti]
let hata = 0
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', t.title, o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, JSON.stringify(say), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
if (!hata) require('fs').writeFileSync(__dirname + '/tr-dizi-testleri-aralik-2.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
