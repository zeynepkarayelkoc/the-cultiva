// Hangi Kızılcık Şerbeti Karakterisin? (3 Aralık 2026)
// Seçim: Keyword Planner (Türkiye) "hangi kızılcık şerbeti karakterisin" 100-1K, sabit (dizi 5. sezonda, Show TV, Cuma).
// Rakipler: onedio, socialappbuilder, hangikaraktersin gibi zayıf test siteleri.
// Karakter bilgileri: en.wikipedia "Kızılcık Şerbeti" (Show TV tanıtımına dayanıyor) ve milligazete.com.tr Kasım 2026 kadro haberi.
// Doğa (Sıla Türkoğlu) 4. sezonda ayrıldı ama dizinin çıkış noktası olduğu için sonuçlarda duruyor.
// Pembe Ünal ilk sezonlardan; Nursema Abdullah Ünal'ın kızı. Spoiler yok, kişilik odaklı.
// İki ailenin farklı yaşam tarzları saygıyla, kimseyi küçümsemeden işleniyor.
// node scripts/tr-kizilcik-serbeti.js -> tr-kizilcik-serbeti.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

// 6 sonuç, her soru 4 şık; kalıp {0,1,2,3},{4,5,0,1},{2,3,4,5} tekrar ediyor, her sonuç 8 kez
const test = { title: 'Hangi Kızılcık Şerbeti Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Kızılcık Şerbeti karakterisin: Kıvılcım, Doğa, Fatih, Abdullah, Pembe ya da Nursema? 12 soruluk kişilik testiyle Ünal ve Arslan ailelerinden hangisine benzediğini bul.',
  questions: [
    K('Ailende büyük bir karar alınacak. Sen ne yaparsın?', [['Fikrimi açıkça söylerim, kimse benim yerime karar veremez', 'kiv'], ['Kalbim ne diyorsa onu yaparım, herkes kabullenir zamanla', 'dog'], ['İki tarafı da üzmeyecek bir yol ararım', 'fat'], ['Son sözü ben söylerim, evin büyüğü benim', 'abd']]),
    K('Arkadaşların seni nasıl tarif eder?', [['Herkesin karnını doyuran, kimseyi kapıda bırakmayan', 'pem'], ['Sessiz ama içinde fırtınalar kopan', 'nur'], ['Dobra, prensipli, biraz da inatçı', 'kiv'], ['Romantik, cesur, biraz da aceleci', 'dog']]),
    K('Hayatta en çok neye değer verirsin?', [['Sevdiğim insana ve verdiğim söze', 'fat'], ['Aile düzenine ve geleneklere', 'abd'], ['Evime ve çocuklarıma', 'pem'], ['Kendi yolumu bulabilmeye', 'nur']]),
    K('Seni en çok ne kızdırır?', [['Kadınlara nasıl yaşayacaklarının söylenmesi', 'kiv'], ['Aşkımın küçümsenmesi', 'dog'], ['Ailemle sevdiğim insan arasında seçim yapmaya zorlanmak', 'fat'], ['Büyüklere saygı gösterilmemesi', 'abd']]),
    K('Bir pazar sabahı nasıl geçer?', [['Kalabalık bir kahvaltı sofrası, her şeyi ben hazırlarım', 'pem'], ['Herkes uyurken kendime ayırdığım sessiz bir saat', 'nur'], ['Gazete, kahve ve uzun bir tartışma', 'kiv'], ['Sevdiğimle sahilde bir yürüyüş', 'dog']]),
    K('Bir tartışmada nasıl birisin?', [['Sakin kalmaya çalışırım, ama biri sınırı aşarsa ben de aşarım', 'fat'], ['Sesimi yükseltmem, bir bakışım yeter', 'abd'], ['Herkesi barıştırmak için araya girerim', 'pem'], ['Susarım, sonra günlerce düşünürüm', 'nur']]),
    K('İş hayatında nasıl birisin?', [['Yönetici ruhluyum, düzen ve disiplin benden sorulur', 'kiv'], ['Hem okurum hem âşık olurum, ikisini de bırakmam', 'dog'], ['Aile şirketinde çalışırım, ama kendi fikrim de vardır', 'fat'], ['İşin başındayım, herkes bana hesap verir', 'abd']]),
    K('Senin için ev ne demek?', [['Benim krallığım. Her köşesini ben bilirim', 'pem'], ['Hem sığınak hem bazen dar gelen bir yer', 'nur'], ['Kızlarımla kurduğum özgür bir alan', 'kiv'], ['Kiminle yaşadığın, nerede olduğundan önemli', 'dog']]),
    K('Aşk senin için ne?', [['Her şeye rağmen yanında durmak', 'fat'], ['Saygı ve sorumluluk. Gerisi sonra gelir', 'abd'], ['Yıllar içinde büyüyen bir alışkanlık, bir yuva', 'pem'], ['Kendimi kaybetmeden sevebilmek', 'nur']]),
    K('Çocuğun senin istemediğin biriyle evlenmek istiyor. Ne yaparsın?', [['Karşı çıkarım, ama sonunda yine onun yanında olurum', 'kiv'], ['Ben de öyle yaptım, ne diyebilirim ki', 'dog'], ['Önce onu dinlerim, sonra ailemi ikna etmeye çalışırım', 'fat'], ['Ailenin onayı olmadan olmaz', 'abd']]),
    K('Seni en iyi anlatan yemek hangisi?', [['Kalabalık sofraya kocaman bir tencere sarma', 'pem'], ['Kimsenin bilmediği, kendime yaptığım bir tatlı', 'nur'], ['Dışarıda, arkadaşlarla, bol sohbetli bir akşam yemeği', 'kiv'], ['Yolda yenen bir simit, aşk her şeye yeter', 'dog']]),
    K('Son soru: hayat felsefen?', [['Sevgi her farkı aşar', 'fat'], ['Ağacın kökü sağlamsa dalları sallanmaz', 'abd'], ['Ev ayakta kalsın, gerisi hallolur', 'pem'], ['Bir gün kendi sesimi de duyuracağım', 'nur']]),
  ],
  outcomes: [
    { key: 'kiv', title: 'Kıvılcım Arslan', color: '#8b2635', description: 'Sen Kıvılcım\'sın. Güçlü, prensipli ve fikrini söylemekten asla çekinmeyen birisin. Kızlarını kendi değerlerinle, ayakları üzerinde duran kadınlar olarak yetiştirdin. İnatçılığın bazen seni zorlasa da sevdiklerin için hep oradasın; karşı çıksan bile sonunda yanlarında durursun.' },
    { key: 'dog', title: 'Doğa', color: '#c4648a', description: 'Sen Doğa\'sın. Kalbinin sesini dinler, sevdiğin insan için herkese karşı durabilirsin. Cesursun, biraz da acelecisin; ama verdiğin kararların arkasında durursun. İki farklı dünyayı bir masada buluşturan, hikâyeyi başlatan kişi sensin.' },
    { key: 'fat', title: 'Fatih Ünal', color: '#3b4a5b', description: 'Sen Fatih\'sin. Ailene bağlısın ama sevdiğin insandan da vazgeçmezsin. Hep iki dünya arasında köprü kurmaya çalışır, kimseyi kırmamak için kendini yorarsın. Sakin görünürsün, ama sevdiğine bir şey olursa o sakinlik bir anda biter.' },
    { key: 'abd', title: 'Abdullah Ünal', color: '#3f6b4a', description: 'Sen Abdullah Ünal\'sın. Evin direği, ailenin başı, işin patronusun. Geleneklere ve düzene önem verirsin; senin için saygı her şeyden önce gelir. Sesini yükseltmene gerek yok, bir bakışın yeter. Kararların sert görünse de hepsinin altında ailenin geleceğine dair bir kaygı yatar.' },
    { key: 'pem', title: 'Pembe Ünal', color: '#a3824a', description: 'Sen Pembe\'sin. Evin kalbi, sofranın sahibi, herkesin derdini dinleyen annesin. Çocukların için yapmayacağın şey yok; bazen onları korurken fazla karışırsın, ama niyetin hep iyidir. Kapın herkese açık, tencerende herkese yer var.' },
    { key: 'nur', title: 'Nursema Ünal', color: '#5a7189', description: 'Sen Nursema\'sın. Sessiz, düşünceli ve içinde sanıldığından çok daha fazlasını taşıyan birisin. Ailene bağlısın ama zaman zaman kendi sesini duyurmanın yollarını ararsın. Görev ile kendi isteklerin arasında kaldığında sabırla bekler, doğru anı kollarsın.' },
  ] }

const say = Object.fromEntries(test.outcomes.map(o => [o.key, 0]))
let hata = 0
for (const q of test.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', o.outcome_key) } else say[o.outcome_key]++ }
console.log(test.title, JSON.stringify(say), /—/.test(JSON.stringify(test)) ? 'EMDASH' : '')
if (!hata) require('fs').writeFileSync(__dirname + '/tr-kizilcik-serbeti.json', JSON.stringify([test]))
console.log(hata ? 'HATA' : 'tamam')
