// Türkçe quizler (4 Aralık 2026): Futbol, Harry Potter, Friends. Her biri 12 soru.
// Keyword Planner (Türkiye): futbol quiz 10K-100K (+%900), harry potter quiz 1K-10K, friends quiz 1K-10K (+%900).
// "quiz" diye arayan bilgi testi istiyor; başlıklar "Quiz" ile başlıyor.
// Yalnızca zamanla değişmeyen bilgiler soruldu (ör. "en çok şampiyon olan", sayı vermeden).
// node scripts/tr-quizler-aralik.js -> tr-quizler-aralik.json
const S = (text, hint, explanation, opts, d) => ({ text, hint, explanation, options: opts.map((t, i) => ({ text: t, is_correct: i === d })) })
const sonuclar = (adlar) => [
  { min_correct: 11, title: adlar[0], color: '#8b2635', description: adlar[4] },
  { min_correct: 8, title: adlar[1], color: '#b5734a', description: adlar[5] },
  { min_correct: 5, title: adlar[2], color: '#9a6b1f', description: adlar[6] },
  { min_correct: 0, title: adlar[3], color: '#7d7264', description: adlar[7] },
]

const futbol = { title: 'Futbol Quiz: 12 Soruda Futbol Bilgini Test Et', lang: 'tr', type: 'bilgi', category: 'yasam', published: true,
  description: 'Futbol quiz: Türk futbolundan Dünya Kupası\'na, efsane oyunculardan kurallara 12 soru. Kolaydan zora sıralı; her cevaptan sonra kısa bir hikâye var.',
  questions: [
    S('Türkiye 2002 Dünya Kupası\'nı kaçıncı sırada bitirdi?', 'Madalya aldık', 'Üçüncü. Türkiye üçüncülük maçında Güney Kore\'yi 3-2 yendi.', ['Dördüncü', 'Üçüncü', 'Çeyrek finalde elendi', 'İkinci'], 1),
    S('Dünya Kupası tarihinin en hızlı golü kime ait?', '11 saniye', 'Hakan Şükür. 2002 Dünya Kupası üçüncülük maçında Güney Kore\'ye 11. saniyede attı.', ['Hakan Şükür', 'Pelé', 'Miroslav Klose', 'Ronaldo Nazário'], 0),
    S('UEFA Kupası\'nı kazanan ilk Türk takımı hangisi?', '2000 yılı, Kopenhag', 'Galatasaray. 17 Mayıs 2000\'de Arsenal\'i penaltılarla yendi; birkaç ay sonra UEFA Süper Kupası\'nı da kazandı.', ['Fenerbahçe', 'Beşiktaş', 'Trabzonspor', 'Galatasaray'], 3),
    S('En çok Dünya Kupası kazanan ülke hangisi?', 'Sarı formalılar', 'Brezilya, beş kez: 1958, 1962, 1970, 1994 ve 2002.', ['Almanya', 'İtalya', 'Brezilya', 'Arjantin'], 2),
    S('2022 Katar Dünya Kupası\'nı hangi ülke kazandı?', 'Finalde Fransa\'yı penaltılarla yendi', 'Arjantin. Final 3-3 bitti, Arjantin penaltılarda kazandı. Messi turnuvanın en iyi oyuncusu seçildi.', ['Fransa', 'Arjantin', 'Hırvatistan', 'Fas'], 1),
    S('2026 Dünya Kupası hangi ülkelerin ev sahipliğinde oynandı?', 'Üç ülke, bir kıta', 'ABD, Kanada ve Meksika. 48 takımla oynanan ilk Dünya Kupası oldu.', ['ABD, Kanada ve Meksika', 'İspanya, Portekiz ve Fas', 'Yalnızca ABD', 'Brezilya ve Arjantin'], 0),
    S('Penaltı noktası kale çizgisinden kaç metre uzaklıktadır?', 'Adı bile oradan geliyor bazı dillerde', 'Yaklaşık 11 metre (12 yarda). Bu yüzden penaltıya "on bir metre" de denir.', ['9 metre', '12 metre', '11 metre', '16,5 metre'], 2),
    S('Brezilya\'ya üç Dünya Kupası kazandıran tek futbolcu kim?', 'Futbolun "Kralı"', 'Pelé. 1958, 1962 ve 1970\'te kupayı kazanan Brezilya kadrolarındaydı; üç kez kazanan tek oyuncu.', ['Garrincha', 'Zico', 'Ronaldinho', 'Pelé'], 3),
    S('Galatasaray efsanesi Metin Oktay\'ın lakabı nedir?', 'Tahtı yok ama tacı var... ya da tersi', '"Taçsız Kral". 1950\'ler ve 60\'larda Galatasaray formasıyla gol krallıklarıyla tanındı.', ['Taçsız Kral', 'Kara Şimşek', 'Kral', 'Baba'], 0),
    S('Fenerbahçe efsanesi Lefter Küçükandonyadis hangi lakapla anılır?', 'Bir akademik unvan', '"Ordinaryüs". Türk futbolunun ilk profesyonel yurt dışı transferlerinden biri olarak Fiorentina\'da da oynadı.', ['Profesör', 'Ordinaryüs', 'Usta', 'Hoca'], 1),
    S('Şampiyonlar Ligi\'ni (eski adıyla Avrupa Kupası) en çok kazanan kulüp hangisi?', 'Beyaz formalı İspanyollar', 'Real Madrid. İlk beş kupayı 1956-1960 arasında üst üste kazandı.', ['AC Milan', 'Bayern Münih', 'Liverpool', 'Real Madrid'], 3),
    S('Türkiye Süper Lig\'de en çok şampiyonluğu olan kulüp hangisi?', 'Sarı kırmızı', 'Galatasaray. Onu Fenerbahçe ve Beşiktaş izliyor; Trabzonspor İstanbul dışından şampiyon olan ilk kulüp.', ['Fenerbahçe', 'Galatasaray', 'Beşiktaş', 'Trabzonspor'], 1),
  ],
  outcomes: sonuclar(['Teknik Direktör', 'Kaptan', 'As Oyuncu', 'Yedek Kulübesi',
    'Neredeyse kusursuz. Taktik tahtası senin; maç yorumlarında herkes sana dönüyor.',
    'Çok iyi. Hem Türk futbolunu hem dünya futbolunu takip ettiğin belli. Bir iki ayrıntı kaçtı, o kadar.',
    'Fena değil. Büyük anları hatırlıyorsun; efsanelerin hikâyelerine biraz daha bakabilirsin.',
    'Bu sefer kulübede kaldın. Ama futbolda her maç yeni bir şans, tekrar dene.']) }

const hp = { title: 'Harry Potter Quiz: Gerçek Bir Potterhead misin?', lang: 'tr', type: 'bilgi', category: 'sinema', published: true,
  description: 'Harry Potter quiz: Hogwarts\'tan Ölüm Yadigârları\'na 12 soru. Kitapları ve filmleri ne kadar iyi biliyorsun? Kolaydan zora, her cevabın arkasında küçük bir ayrıntı var.',
  questions: [
    S('Harry\'nin baykuşunun adı nedir?', 'Kar beyazı', 'Hedwig. Hagrid ona on birinci doğum gününde hediye etmişti.', ['Errol', 'Hedwig', 'Pigwidgeon', 'Hermes'], 1),
    S('Hogwarts Ekspresi King\'s Cross\'ta hangi perondan kalkar?', 'Duvarın içinden geçmen gerek', '9¾ numaralı peron, 9 ve 10 numaralı peronlar arasındaki duvardan geçilerek ulaşılır.', ['7½', '10¼', '9¾', '8⅔'], 2),
    S('Dursley ailesi hangi adreste yaşar?', 'Little Whinging, Surrey', 'Privet Drive 4. Harry merdiven altındaki dolapta yatıyordu.', ['Privet Drive 4', 'Grimmauld Meydanı 12', 'Örümcek Sokağı', 'Godric\'s Hollow'], 0),
    S('Quidditch\'te Altın Top\'u yakalayan takım kaç puan alır?', 'Maç genelde orada biter', '150 puan. Yakalanınca maç sona erer.', ['50', '100', '200', '150'], 3),
    S('Dumbledore\'un anka kuşunun adı nedir?', 'Gözyaşları iyileştirir', 'Fawkes. Harry\'nin asasındaki anka tüyü de ondan.', ['Fawkes', 'Buckbeak', 'Nagini', 'Norbert'], 0),
    S('Ron\'un faresi Scabbers aslında kimdir?', 'Kılık değiştiren bir büyücü', 'Peter Pettigrew. Harry\'nin anne babasını Voldemort\'a ele veren kişi.', ['Sirius Black', 'Remus Lupin', 'Peter Pettigrew', 'Barty Crouch'], 2),
    S('Voldemort\'un gerçek adı nedir?', 'Harflerini karıştırınca "I am Lord Voldemort" çıkar', 'Tom Marvolo Riddle. İsmin anagramı İkinci kitapta ortaya çıkar.', ['Tom Marvolo Riddle', 'Salazar Gaunt', 'Morfin Riddle', 'Gellert Grindelwald'], 0),
    S('Harry\'nin patronusu hangi hayvandır?', 'Babası da aynı şekle dönüşebiliyordu', 'Bir erkek geyik. James Potter\'ın animagus formu da geyikti, lakabı Çatalak.', ['Kartal', 'Kurt', 'Aslan', 'Geyik'], 3),
    S('Hangisi Ölüm Yadigârları\'ndan biri değildir?', 'Üç kardeşin hikâyesi', 'Erised Aynası. Üç yadigâr Mürver Asa, Diriltme Taşı ve Görünmezlik Pelerini\'dir.', ['Mürver Asa', 'Erised Aynası', 'Diriltme Taşı', 'Görünmezlik Pelerini'], 1),
    S('Snape\'in patronusu hangi hayvandır?', '"Always"', 'Dişi bir geyik, Lily Potter\'ın patronusuyla aynı. Snape\'in sırrının anahtarı.', ['Yılan', 'Yarasa', 'Dişi geyik', 'Kuzgun'], 2),
    S('Harry\'nin asasının özünde ne vardır?', 'Voldemort\'unkiyle aynı kuştan', 'Anka kuşu tüyü. İki asanın özü de Fawkes\'tan geldiği için birbirine karşı düzgün çalışmazlar.', ['Ejderha yürek teli', 'Tekboynuz kılı', 'Veela saçı', 'Anka kuşu tüyü'], 3),
    S('Hermione\'nin ikinci kitapta yanlışlıkla dönüştüğü şey nedir?', 'Çok Özlü İksir kazası', 'Kedi benzeri bir yaratık. Millicent Bulstrode\'un saçı sandığı tel aslında bir kedi tüyüydü.', ['Kedi', 'Baykuş', 'Fare', 'Köpek'], 0),
  ],
  outcomes: sonuclar(['Hogwarts Müdürü', 'Seherbaz', 'Hogwarts Öğrencisi', 'Muggle',
    'Kusursuza yakın. Kitapları da filmleri de ezbere biliyorsun; Dumbledore seninle gurur duyardı.',
    'Çok iyi. Büyücülük dünyasında rahatsın, birkaç ayrıntı kaçtı sadece.',
    'Fena değil. Temel bilgiler tamam, bir maraton daha seni üst seviyeye taşır.',
    'Muggle olabilirsin ama umut var. Felsefe Taşı\'ndan başla, gerisi gelir.']) }

const friends = { title: 'Friends Quiz: Diziyi Ne Kadar İyi Biliyorsun?', lang: 'tr', type: 'bilgi', category: 'sinema', published: true,
  description: 'Friends quiz: Central Perk\'ten Smelly Cat\'e 12 soru. Ross, Rachel, Monica, Chandler, Joey ve Phoebe\'yi ne kadar iyi tanıyorsun?',
  questions: [
    S('Arkadaşların takıldığı kafenin adı nedir?', 'Turuncu kanepe', 'Central Perk. Rachel ilk sezonlarda burada garsonluk yapıyordu.', ['Central Perk', 'Monica\'s', 'Java Joe', 'The Grind'], 0),
    S('Phoebe\'nin en ünlü şarkısının adı nedir?', 'Kokulu bir kedi', '"Smelly Cat". Phoebe\'nin Central Perk\'te gitarıyla söylediği şarkıların en bilineni.', ['Happy Cat', 'Smelly Cat', 'Little Black Cat', 'Lonely Cat'], 1),
    S('Ross\'un ilk sezonlardaki evcil maymununun adı nedir?', 'Sonradan filmlerde oynuyor', 'Marcel. Ross onu bir hayvanat bahçesine vermek zorunda kaldı.', ['George', 'Bubbles', 'Marcel', 'Max'], 2),
    S('Joey\'nin pembe dizide oynadığı doktor karakterinin adı nedir?', 'Days of Our Lives', 'Dr. Drake Ramoray. Karakter asansör boşluğuna düşerek diziden çıkarılmıştı.', ['Dr. Drake Ramoray', 'Dr. Joey Tribbiani', 'Dr. Mike Hannigan', 'Dr. Richard Burke'], 0),
    S('Joey\'nin asla paylaşmadığı şey nedir?', '"Joey doesn\'t share..."', 'Yemeğini. "Joey doesn\'t share food!" dizinin en çok alıntılanan repliklerinden.', ['Kanepesini', 'Kıyafetlerini', 'Sevgilisini', 'Yemeğini'], 3),
    S('"We were on a break!" (Ara vermiştik!) cümlesi kime ait?', 'Rachel\'la ilişkisi', 'Ross. Dizi boyunca tekrar tekrar gelen bir tartışma.', ['Chandler', 'Joey', 'Ross', 'Mike'], 2),
    S('Chandler\'ın göbek adı nedir?', 'Utanç verici bir isim', 'Muriel. Chandler Muriel Bing.', ['Muriel', 'Morgan', 'Martin', 'Maurice'], 0),
    S('Phoebe\'nin ikiz kız kardeşinin adı nedir?', 'Mad About You dizisinde de görünüyor', 'Ursula. Lisa Kudrow aynı karakteri "Mad About You" dizisinde de oynamıştı.', ['Ursula', 'Leslie', 'Frank', 'Alice'], 0),
    S('Ross dizi boyunca kaç kez boşanır?', 'Carol, Emily, Rachel', 'Üç kez: Carol, Emily ve Las Vegas\'ta evlendiği Rachel.', ['Bir', 'İki', 'Üç', 'Dört'], 2),
    S('Chandler\'ın ilk sezonlardaki işi nedir?', 'Kimse tam olarak bilmiyor', 'İstatistik analizi ve veri yeniden yapılandırma. Arkadaşlarının hiçbiri ne yaptığını bilmiyordu.', ['Reklamcılık', 'Muhasebe', 'Avukatlık', 'İstatistik analizi ve veri yeniden yapılandırma'], 3),
    S('Monica bir Şükran Günü\'nde kafasına ne geçirir?', 'Chandler\'ı güldürmek için', 'Bir hindi. Üstüne güneş gözlüğü ve fes takıp dans etti.', ['Kabak', 'Hindi', 'Tencere', 'Pasta'], 1),
    S('Friends kaç sezon sürdü?', '1994-2004', 'On sezon, 236 bölüm.', ['8', '9', '10', '12'], 2),
  ],
  outcomes: sonuclar(['Central Perk Müdavimi', 'Altıncı Arkadaş', 'Komşu', 'Ugly Naked Guy',
    'Mükemmel. Friends\'i ezbere biliyorsun; turuncu kanepede senin de bir yerin var.',
    'Çok iyi. Grubun yedinci üyesi olabilirdin, birkaç ayrıntı kaçtı sadece.',
    'Fena değil. Ana sahneleri hatırlıyorsun, bir maraton daha iyi gelir.',
    'Karşı apartmandan izliyormuşsun gibi. Bir sezon açıp başlamanın tam zamanı.']) }

const TESTLER = [futbol, hp, friends]
let hata = 0
for (const t of TESTLER) {
  if (t.questions.length !== 12) { hata++; console.log('SORU SAYISI', t.title) }
  const yer = t.questions.map(q => q.options.findIndex(o => o.is_correct))
  if (yer.some(y => y < 0)) { hata++; console.log('DOĞRU YOK', t.title) }
  console.log(t.title, 'doğru şıklar', yer.join(''), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
if (!hata) require('fs').writeFileSync(__dirname + '/tr-quizler-aralik.json', JSON.stringify(TESTLER))
console.log(hata ? 'HATA' : 'tamam')
