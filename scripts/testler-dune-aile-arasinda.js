// 5 Aralık 2026: Dune karakter testi (TR + EN) ve Aile Arasında karakter testi (TR).
// Aile Arasında: 2 Aile Arasında 4 Aralık 2026'da vizyona girdi (BKM, yön. Ozan Açıktan, senaryo Gülse Birsel).
//   Karakterler ilk filmden (2017): Fiko (Engin Günaydın), Solmaz (Demet Evgar), Haşmet Kurt (Erdal Özyağcılar),
//   Mükerrem Kurt (Devrim Yakut). Kaynak: Wikipedia (Aile Arasında), Milliyet. İkinci filmden spoiler yok.
// Dune: Villeneuve filmleri ve Frank Herbert'in romanındaki bilinen özellikler. Baron ve Feyd-Rautha
//   şiddet yüzünden dışarıda; "hesapçı" taraf Irulan ve Rahibe Ana Mohiam.
// node scripts/testler-dune-aile-arasinda.js -> testler-dune-aile-arasinda.json
const K = (text, pairs) => ({ text, hint: '', options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })

/* ---------- Dune TR: 8 sonuç, 12 soru, çift sorular A grubu, tek sorular B grubu ---------- */
const duneTr = { title: 'Hangi Dune Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Dune karakterisin: Paul Atreides, Chani, Lady Jessica, Stilgar, Duncan Idaho, Gurney Halleck, Prenses Irulan ya da Rahibe Ana Mohiam? 12 soruluk Dune kişilik testiyle Arrakis\'teki yerini bul.',
  questions: [
    K('Arrakis\'e yeni geldin. İlk gece ne yaparsın?', [['Pencereden çölü izler, bir şeylerin beni beklediğini hissederim', 'paul'], ['Ben zaten buralıyım. Yabancıları uzaktan izlerim', 'chani'], ['Sarayın her köşesini kontrol eder, kime güvenebileceğimi tartarım', 'jessica'], ['Su kaynaklarını ve yolları öğrenirim, hayatta kalmak önce gelir', 'stilgar']]),
    K('Arkadaş grubunda nasıl birisin?', [['Herkesi güldüren, gecenin ortasında kılıç çeken neşeli olan', 'duncan'], ['Gitarı alıp şarkı söyleyen ama en sert eğitimi de veren', 'gurney'], ['Her şeyi not alan, kimin ne dediğini unutmayan', 'irulan'], ['Az konuşan ama herkesin sırrını bilen', 'mohiam']]),
    K('Bir karar vermen gerekiyor ve herkes sana bakıyor. Sen?', [['Gelecekte ne olacağını görmeye çalışırım, sonra seçerim', 'paul'], ['Kalbimin ve halkımın doğru dediğini yaparım', 'chani'], ['Sakinleşir, korkuyu geçip giderim, sonra konuşurum', 'jessica'], ['Geleneklere bakarım, atalarımız bu durumda ne yapmıştı?', 'stilgar']]),
    K('Bir yemek davetinde hangisisin?', [['Masanın başında hikâye anlatan, şarabı döken', 'duncan'], ['Sofranın sonunda müzik çalan', 'gurney'], ['Kimin kimin yanına oturduğunu not eden', 'irulan'], ['Yemeğe dokunmadan önce zehirli mi diye bakan', 'mohiam']]),
    K('Hangi Dune nesnesi seni anlatır?', [['Kumda bıraktığım ritimsiz adımlar', 'paul'], ['Bir damıtıcı giysi. Tek damla bile israf olmaz', 'chani'], ['Bene Gesserit\'in Ses\'i. Bir kelimeyle herkesi durdururum', 'jessica'], ['Bir kris bıçağı, kutsal ve keskin', 'stilgar']]),
    K('Seni en çok ne sinirlendirir?', [['Sözünü tutmayan insanlar', 'duncan'], ['Disiplinsizlik ve gevşeklik', 'gurney'], ['Tarihin yanlış yazılması', 'irulan'], ['Planlarıma burnunu sokan acemiler', 'mohiam']]),
    K('Pazar sabahı. Ne yapıyorsun?', [['Garip rüyalar gördüm, onları yorumlamaya çalışıyorum', 'paul'], ['Gün doğmadan çıkıp kumlarda yürüyorum', 'chani'], ['Meditasyon yapıyorum, sonra herkesin kahvaltısını düzenliyorum', 'jessica'], ['Herkesi erkenden kaldırıp işe koşturuyorum', 'stilgar']]),
    K('En büyük gücün ne?', [['Sadakatim. Gerekirse kendimi feda ederim', 'duncan'], ['Hem sanatçıyım hem savaşçı', 'gurney'], ['Zekâm ve kalemim', 'irulan'], ['Sabrım. Planlarım nesiller sürer', 'mohiam']]),
    K('Bir kum solucanı ufukta belirdi. Sen?', [['Korkmam, ona binmenin zamanı geldi', 'paul'], ['Kancalarımı hazırlarım, bunu yüz kez yaptım', 'chani'], ['Herkesi sakin tutar, ritimsiz yürümelerini söylerim', 'jessica'], ['"Şai-Hulud geliyor" der, herkese yönü gösteririm', 'stilgar']]),
    K('Bir grup ödevinde hangi roldesin?', [['Moral veren, herkesi motive eden', 'duncan'], ['Herkesi çalıştıran sert ama adil hoca', 'gurney'], ['Raporu yazan ve sunumu yapan', 'irulan'], ['Perde arkasından her şeyi yöneten', 'mohiam']]),
    K('En büyük korkun ne?', [['Kaderimden kaçamamak', 'paul'], ['Sevdiğim insanın başkasına dönüşmesi', 'chani'], ['Oğlumu koruyamamak', 'jessica'], ['Halkımın inancının boşa çıkması', 'stilgar']]),
    K('Son soru: Bir baharat kahvesi ısmarlasan yanına ne alırsın?', [['Bir kılıç ve iyi bir hikâye', 'duncan'], ['Gitarımı, sonra birkaç kıta şiir', 'gurney'], ['Defterimi, bu anı yazmalıyım', 'irulan'], ['Hiçbir şey. Kahvenin içinde ne olduğunu zaten biliyorum', 'mohiam']]),
  ],
  outcomes: [
    { key: 'paul', title: 'Paul Atreides', color: '#8b2635', description: 'Sen Paul Atreides\'sin. Bir dükün oğlu olarak doğdun ama kaderin seni çok daha büyük bir yola itiyor. Geleceği sezer, insanları etkiler, hep birkaç adım ileriyi düşünürsün. Tatlı kusurun: bazen omuzlarındaki yük o kadar ağırlaşır ki bugünü yaşamayı unutursun.' },
    { key: 'chani', title: 'Chani', color: '#b5734a', description: 'Sen Chani\'sin. Çölün kızısın: güçlü, dürüst ve kimseye boyun eğmeyen. Kimin ne dediğinden çok neyi yaptığına bakarsın, kahramanlık hikâyelerine kolay kanmazsın. Sevdiğinde tüm kalbinle seversin, ama ilkelerini sevgi uğruna bile çiğnemezsin.' },
    { key: 'jessica', title: 'Lady Jessica', color: '#5c3460', description: 'Sen Lady Jessica\'sın. Zarif, sakin ve sanıldığından çok daha güçlüsün. Bene Gesserit eğitimin sana korkuyu kontrol etmeyi öğretti; bir bakışla odadaki havayı değiştirirsin. Sevdiklerini korumak için kuralları değiştirmekten çekinmezsin.' },
    { key: 'stilgar', title: 'Stilgar', color: '#9a6b1f', description: 'Sen Stilgar\'sın. Halkının lideri, geleneklerin bekçisi ve çölün en güvenilir adamısın. Bir şeye inandığında tüm gücünle inanırsın; bu inancın bazen seni herkesten heyecanlı yapar. Kabilende su ve söz aynı değerdedir: ikisi de boşa harcanmaz.' },
    { key: 'duncan', title: 'Duncan Idaho', color: '#3f6b4a', description: 'Sen Duncan Idaho\'sun. Atreides Hanedanı\'nın en neşeli ve en sadık savaşçısısın. Gittiğin her yerde dost edinirsin; insanlar sana hemen güvenir. Sevdiklerin için kendini ortaya atmaktan hiç çekinmezsin, ki bu hem en güzel hem en tehlikeli huyun.' },
    { key: 'gurney', title: 'Gurney Halleck', color: '#5a7189', description: 'Sen Gurney Halleck\'sin. Elinde bir gün kılıç, bir gün baliset: hem savaşçı hem şairsin. Dışarıdan sert ve huysuz görünürsün, eğitimlerin de acımasızdır, ama hepsi sevdiklerin hazır olsun diye. Her durum için ezberinde bir dize vardır.' },
    { key: 'irulan', title: 'Prenses Irulan', color: '#6b2f4f', description: 'Sen Prenses Irulan\'sın. İmparatorun kızısın; zeki, eğitimli ve sarayın oyunlarını herkesten iyi bilen. Olan biteni izler, not alır, sonra tarihi sen yazarsın. Soğuk görünebilirsin, ama aslında her şeyi herkesten iyi anlayan sensin.' },
    { key: 'mohiam', title: 'Rahibe Ana Mohiam', color: '#2b2633', description: 'Sen Rahibe Ana Mohiam\'sın. Sabırlı, keskin ve hesapçısın; planların bir ömürden uzun sürer. İnsanları sınar, kimin gerçekten güçlü olduğunu ilk sen görürsün. Kalbin kolay yumuşamaz, ama söylediklerinin çoğu sonunda doğru çıkar.' },
  ] }

/* ---------- Dune EN ---------- */
const duneEn = { title: 'Which Dune Character Are You?', lang: 'en', type: 'kisilik', category: 'sinema', published: true,
  description: 'Which Dune character are you: Paul Atreides, Chani, Lady Jessica, Stilgar, Duncan Idaho, Gurney Halleck, Princess Irulan or Reverend Mother Mohiam? Take this 12-question Dune personality quiz and find your place on Arrakis.',
  questions: [
    K('You have just arrived on Arrakis. What do you do on your first night?', [['Watch the desert from the window and feel that something is waiting for me', 'paul'], ['I\'m from here. I watch the newcomers from a distance', 'chani'], ['Check every corner of the palace and weigh who I can trust', 'jessica'], ['Learn where the water and the safe routes are. Survival comes first', 'stilgar']]),
    K('What are you like in your friend group?', [['The cheerful one who makes everyone laugh and draws a sword at midnight', 'duncan'], ['The one who grabs a guitar, but also runs the toughest training', 'gurney'], ['The one who takes notes and never forgets who said what', 'irulan'], ['The quiet one who knows everybody\'s secrets', 'mohiam']]),
    K('You have to make a decision and everyone is looking at you.', [['I try to see what the future holds, then I choose', 'paul'], ['I do what my heart and my people say is right', 'chani'], ['I breathe, let the fear pass through me, then I speak', 'jessica'], ['I look to tradition. What did our ancestors do?', 'stilgar']]),
    K('Which one are you at a dinner party?', [['Telling stories at the head of the table, spilling the wine', 'duncan'], ['Playing music once dessert is served', 'gurney'], ['Noting who sat next to whom', 'irulan'], ['Checking the food for poison before taking a bite', 'mohiam']]),
    K('Which Dune object describes you best?', [['My footprints in the sand, walking without rhythm', 'paul'], ['A stillsuit. Not a single drop is wasted', 'chani'], ['The Bene Gesserit Voice. One word and everyone stops', 'jessica'], ['A crysknife, sacred and sharp', 'stilgar']]),
    K('What annoys you the most?', [['People who don\'t keep their word', 'duncan'], ['Sloppiness and lack of discipline', 'gurney'], ['History written wrong', 'irulan'], ['Amateurs meddling in my plans', 'mohiam']]),
    K('It\'s Sunday morning. What are you doing?', [['I had strange dreams and I\'m trying to read them', 'paul'], ['Out before sunrise, walking on the dunes', 'chani'], ['Meditating, then organizing everyone\'s breakfast', 'jessica'], ['Waking everybody up early and putting them to work', 'stilgar']]),
    K('What is your greatest strength?', [['Loyalty. I would sacrifice myself if needed', 'duncan'], ['I\'m both an artist and a fighter', 'gurney'], ['My mind and my pen', 'irulan'], ['Patience. My plans span generations', 'mohiam']]),
    K('A sandworm appears on the horizon.', [['No fear. It\'s time to ride it', 'paul'], ['I ready my hooks. I\'ve done this a hundred times', 'chani'], ['I keep everyone calm and tell them to walk without rhythm', 'jessica'], ['"Shai-Hulud is coming," I say, and show everyone the way', 'stilgar']]),
    K('What is your role in a group project?', [['The one who keeps morale up', 'duncan'], ['The strict but fair coach who makes everyone work', 'gurney'], ['The one who writes the report and presents it', 'irulan'], ['The one running everything from behind the curtain', 'mohiam']]),
    K('What is your biggest fear?', [['Not being able to escape my destiny', 'paul'], ['The person I love turning into someone else', 'chani'], ['Failing to protect my son', 'jessica'], ['My people\'s faith turning out to be in vain', 'stilgar']]),
    K('Last one: you order a spice coffee. What do you bring along?', [['A sword and a good story', 'duncan'], ['My guitar and a few verses', 'gurney'], ['My notebook. This moment must be recorded', 'irulan'], ['Nothing. I already know what\'s in the coffee', 'mohiam']]),
  ],
  outcomes: [
    { key: 'paul', title: 'Paul Atreides', color: '#8b2635', description: 'You are Paul Atreides. Born the son of a duke, you are pulled toward a destiny much bigger than you. You sense what\'s coming, move people and always think a few steps ahead. Your sweet flaw: the weight on your shoulders sometimes makes you forget to live in the present.' },
    { key: 'chani', title: 'Chani', color: '#b5734a', description: 'You are Chani. A daughter of the desert: strong, honest and impossible to push around. You judge people by what they do, not what they say, and you don\'t fall for hero stories easily. When you love, you love with your whole heart, but never at the cost of your principles.' },
    { key: 'jessica', title: 'Lady Jessica', color: '#5c3460', description: 'You are Lady Jessica. Graceful, calm and far more powerful than people assume. Your Bene Gesserit training taught you to master fear; one look from you changes the mood in a room. To protect the people you love, you\'re willing to bend any rule.' },
    { key: 'stilgar', title: 'Stilgar', color: '#9a6b1f', description: 'You are Stilgar. A leader of your people, keeper of tradition and the most reliable person in the desert. When you believe in something, you believe with everything you have, which sometimes makes you the most excited person in the room. In your tribe, water and words are worth the same: neither is wasted.' },
    { key: 'duncan', title: 'Duncan Idaho', color: '#3f6b4a', description: 'You are Duncan Idaho. The most cheerful and most loyal fighter of House Atreides. You make friends wherever you go and people trust you instantly. You never hesitate to put yourself on the line for the people you love, which is both your best and most dangerous trait.' },
    { key: 'gurney', title: 'Gurney Halleck', color: '#5a7189', description: 'You are Gurney Halleck. A sword one day, a baliset the next: warrior and poet at once. You come across as gruff, and your training sessions are brutal, but it\'s all so your people are ready. You have a verse memorized for every occasion.' },
    { key: 'irulan', title: 'Princess Irulan', color: '#6b2f4f', description: 'You are Princess Irulan. The Emperor\'s daughter: clever, educated and fluent in the games of the court. You watch, you take notes, and in the end you are the one who writes history. You may seem cool, but you understand everything better than anyone.' },
    { key: 'mohiam', title: 'Reverend Mother Mohiam', color: '#2b2633', description: 'You are Reverend Mother Mohiam. Patient, sharp and calculating, with plans that outlast a lifetime. You test people and see who is truly strong before anyone else does. Your heart doesn\'t soften easily, but most of what you say turns out to be true.' },
  ] }

/* ---------- Aile Arasında TR: 4 sonuç, 12 soru ---------- */
const aile = { title: 'Hangi Aile Arasında Karakterisin?', lang: 'tr', type: 'kisilik', category: 'sinema', published: true,
  description: 'Hangi Aile Arasında karakterisin: Fiko, Solmaz, Haşmet Kurt ya da Mükerrem Kurt? 2 Aile Arasında vizyondayken 12 soruluk testle düğünde hangi karakter olacağını bul.',
  questions: [
    K('Bir düğüne davet edildin. Hazırlığın nasıl?', [['Son dakika takım elbisemi ütülerim, kravatı da birine bağlatırım', 'fiko'], ['Sahne kıyafetimi çıkarırım, belki bir şarkı da söylerim', 'solmaz'], ['Takıyı en büyüğünden alırım, herkes görsün', 'hasmet'], ['Kimin ne giyeceğini, kimin nereye oturacağını ben belirlerim', 'mukerrem']]),
    K('Biri senden yalan söylemeni istedi. Ne olur?', [['Yüzüm kızarır, kekelerim, üç cümlede yakalanırım', 'fiko'], ['Ben hallederim, yeter ki iş bozulmasın', 'solmaz'], ['Yalana gerek yok, ben ne dersem o olur', 'hasmet'], ['Ben söylemem ama söyleyeni hemen fark ederim', 'mukerrem']]),
    K('Akşam yemeğinde menü sende. Ne pişer?', [['Ne varsa. Menemen yaparım, herkes doyar', 'fiko'], ['Dışarıdan söyleriz, ben masayı şenlendiririm', 'solmaz'], ['Kebap. Adana usulü, acılı, bol', 'hasmet'], ['Üç çeşit ana yemek, beş çeşit meze. Eksik olursa ayıp olur', 'mukerrem']]),
    K('Aile grubunda en çok ne yaparsın?', [['Mesajları geç görür, "ne oldu?" diye sorarım', 'fiko'], ['Sesli mesaj atarım, hem de uzun', 'solmaz'], ['Az yazarım ama yazdığım son söz olur', 'hasmet'], ['Grubu ben kurdum, kuralları da ben koyarım', 'mukerrem']]),
    K('Pazar sabahı nasıl geçer?', [['Dükkânı açarım, çayı demlerim, mahalleyle sohbet', 'fiko'], ['Geç kalkarım, dün gece sahne vardı', 'solmaz'], ['Erkenden kalkarım, herkes de kalkacak', 'hasmet'], ['Kahvaltı sofrasını kurarım, eksik varsa herkes duyar', 'mukerrem']]),
    K('Restoranda hesap geldi.', [['Cüzdanı çıkarırım, sonra kartın limitini hatırlarım', 'fiko'], ['"Bu akşam bizden" derim, sonra kimin ödeyeceğine bakarız', 'solmaz'], ['Kimse elini cebine atamaz, hesap benden', 'hasmet'], ['Hesabı kontrol ederim, fazla yazdılarsa garsonu çağırırım', 'mukerrem']]),
    K('Seni en çok ne üzer?', [['Sevdiğim insanları hayal kırıklığına uğratmak', 'fiko'], ['Kızımın mutluluğunun gölgelenmesi', 'solmaz'], ['Ailemin itibarının zedelenmesi', 'hasmet'], ['Âdetlerin, usullerin bozulması', 'mukerrem']]),
    K('Bir anlaşmazlık çıktı. Rolün?', [['Arada kalırım, iki tarafa da hak veririm', 'fiko'], ['Durumu tatlıya bağlayan bir çözüm bulurum', 'solmaz'], ['Masaya vurur, son sözü söylerim', 'hasmet'], ['Sessizce dinler, sonra kimin haklı olduğunu açıklarım', 'mukerrem']]),
    K('Arkadaşların seni nasıl anlatır?', [['Saf ama iyi kalpli, güvenilir biri', 'fiko'], ['Neşeli, cesur, hayatın içinden', 'solmaz'], ['Sözünün eri, biraz sert', 'hasmet'], ['Titiz, kuralcı, ama her şeyi organize eden', 'mukerrem']]),
    K('Dünürlerle ilk tanışma. Sen?', [['Ne diyeceğimi bilemem, terlemeye başlarım', 'fiko'], ['Sohbeti başlatırım, ortam hemen ısınır', 'solmaz'], ['Ailemin geçmişini, toprağımızı anlatırım', 'hasmet'], ['Evi, sofrayı, gelinin terbiyesini incelerim', 'mukerrem']]),
    K('Bir sır öğrendin.', [['Saklamaya çalışırım ama yüzümden okunur', 'fiko'], ['Doğru zamanı beklerim, sonra ortaya çıkarırım', 'solmaz'], ['Sır mı? Bende sır kalmaz, açıkça konuşurum', 'hasmet'], ['Zaten biliyordum', 'mukerrem']]),
    K('Son soru: Düğünde hangi şarkı çalarsa piste çıkarsın?', [['Hiçbiri, ama zorla kaldırırlarsa göbek atarım', 'fiko'], ['Mikrofonu alırım, şarkıyı ben söylerim', 'solmaz'], ['Bir halay, en başta mendil bende', 'hasmet'], ['Pistte değil, masada; kimin nasıl oynadığını izlerim', 'mukerrem']]),
  ],
  outcomes: [
    { key: 'fiko', title: 'Fiko', color: '#8b2635', description: 'Sen Fiko\'sun. İyi kalpli, saf ve dünyanın en kötü yalancısısın; ama tam da bu yüzden herkes sana güvenir. Başına gelmeyen kalmaz, yine de sevdiklerin için en garip rolü bile üstlenirsin. Kriz anında terleyebilirsin, ama sonunda kalbinle kazanırsın.' },
    { key: 'solmaz', title: 'Solmaz', color: '#b5734a', description: 'Sen Solmaz\'sın. Hayatın içinden, neşeli ve pratik zekâlısın; her krizden bir çıkış yolu bulursun. Kızın ya da sevdiklerin söz konusu olduğunda planın hazırdır, gerekirse biraz da senaryo yazarsın. Sahne de senin, mikrofon da.' },
    { key: 'hasmet', title: 'Haşmet Kurt', color: '#9a6b1f', description: 'Sen Haşmet Kurt\'sun. Sözünün eri, cömert ve ailesinin itibarına her şeyden çok değer veren birisin. Masaya vurduğunda tartışma biter, ama hesabı da her zaman sen ödersin. Sert görünürsün, ama sevdiklerin için yapmayacağın şey yoktur.' },
    { key: 'mukerrem', title: 'Mükerrem Kurt', color: '#5c3460', description: 'Sen Mükerrem Kurt\'sun. Titiz, gelenekçi ve gözünden hiçbir şey kaçmayan birisin. Düğünü de, sofrayı da, aileyi de sen yönetirsin; usul her şeydir. Biraz kuralcı bulunabilirsin, ama sen olmasan hiçbir iş yolunda gitmez.' },
  ] }

for (const t of [duneTr, duneEn, aile]) t.questions.forEach((q, i) => { const k = (i * 3) % q.options.length; q.options = [...q.options.slice(k), ...q.options.slice(0, k)] })

const TESTLER = [duneTr, duneEn, aile]
let hata = 0
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) { if (!(o.outcome_key in say)) { hata++; console.log('TANIMSIZ', t.title, o.outcome_key) } else say[o.outcome_key]++ }
  console.log(t.title, t.title.length, JSON.stringify(say), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
if (!hata) require('fs').writeFileSync(__dirname + '/testler-dune-aile-arasinda.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
