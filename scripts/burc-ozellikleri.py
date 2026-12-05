# 12 burcun özellikleri yazıları (kategori: astroloji, ana sayfada görünmez).
# Keyword Planner (Türkiye): "koç burcu özellikleri", "akrep burcu özellikleri" vb. her biri 10K-100K.
# Her yazı: genel karakter, güçlü yanlar, zayıf yanlar, aşkta, kadını, erkeği, iş ve para, uyumlu burçlar.
# Uyumlu burçlar lib/burclar.ts'teki puanlamayla aynı (en yüksek 3 ve en zorlu 2), çift sayfalarına bağlanıyor.
# Astroloji eğlence amaçlı; yazının sonunda da bu belirtiliyor.
# python3 scripts/burc-ozellikleri.py -> scripts/burc-ozellikleri.json
import json, subprocess, re

S = 'https://www.thecultiva.com'

# Uyum sıralaması: lib/burclar.ts ile aynı sonucu almak için TS'i esbuild ile derleyip çalıştır
siralama = json.loads(subprocess.check_output(['node', '-e', '''
const m=require('/tmp/burclar-derli.js');
const o={};for(const b of m.BURCLAR){o[b.slug]=m.burcSiralamasi(b).filter(x=>x.b.slug!==b.slug).map(x=>({slug:x.b.slug,ad:x.b.ad,g:x.p.genel,cift:m.ciftSlug(b,x.b)}))}
console.log(JSON.stringify(o))''']).decode())

ARK = {'koc': 'Arkadaşlıkta Koç, plan yapan ve herkesi harekete geçiren kişidir. Sözünü dolandırmaz; bir arkadaşı haksızlığa uğradığında ilk o ayağa kalkar. Onunla arkadaş olmak heyecanlıdır ama arada bir onun hızına yetişmek yorucu olabilir.', 'boga': 'Arkadaşlıkta Boğa, yıllar geçse de yerinde duran dosttur. Çok kişiyle değil ama derin bağlar kurar. Güzel bir sofra, uzun bir sohbet ve sadakat onun arkadaşlık tarifidir.', 'ikizler': 'Arkadaşlıkta İkizler, her ortamın neşesi ve herkesi tanıyan kişidir. Haberleri ilk o duyar, sohbeti ilk o başlatır. Geniş bir çevresi vardır; yakın dostları ise onun hem eğlenceli hem düşündürücü yanını bilir.', 'yengec': 'Arkadaşlıkta Yengeç, dertleşilecek ilk kişidir. Doğum günlerini unutmaz, hasta olduğunuzda kapınızı çalar. Yakın çevresine çok bağlıdır; kırıldığında ise bunu söylemekte zorlanır.', 'aslan': 'Arkadaşlıkta Aslan, cömert ve koruyucudur. Arkadaşlarını her yerde savunur, onların başarısını kendi başarısı gibi kutlar. Karşılığında sadakat ve biraz da ilgi bekler.', 'basak': 'Arkadaşlıkta Başak, sorun çıktığında aranan kişidir. Pratik çözümler üretir, dürüst geri bildirim verir. Sevgisini bazen eleştiri gibi gösterse de niyeti her zaman yardım etmektir.', 'terazi': 'Arkadaşlıkta Terazi, grubun arabulucusudur. Herkesle iyi geçinir, küsleri barıştırır, buluşmaları organize eder. Arkadaşları onun zarafetine ve adil bakışına güvenir.', 'akrep': 'Arkadaşlıkta Akrep, az ama öz insanla yakınlaşır. Sırlarınızı güvenle saklar, zor gününüzde sonuna kadar yanınızda durur. Güvenini kaybedenler için ise geri dönüş zordur.', 'yay': 'Arkadaşlıkta Yay, maceraların ortağıdır: son dakika tatilleri, uzun yol sohbetleri, yeni deneyimler. Dürüst ve neşelidir; sözünü sakınmaması bazen kırıcı olsa da kötü niyet taşımaz.', 'oglak': 'Arkadaşlıkta Oğlak, yavaş ısınan ama hep güvenilen dosttur. Sözünü tutar, gerektiğinde akıl verir, zor zamanda somut destek olur. Yıllar içinde en sağlam dostlukları kuran burçlardandır.', 'kova': 'Arkadaşlıkta Kova, belki de zodyakın en iyi dostudur: yargılamaz, özgürlüğe saygı duyar, ilginç fikirleriyle ufkunuzu açar. Kalabalık bir çevresi olsa da herkese eşit mesafede durur.', 'balik': 'Arkadaşlıkta Balık, şefkatli ve anlayışlıdır. Sizi dinler, yargılamaz, duygularınızı sizden önce sezer. Fazla verici olduğu için arkadaşlıklarında sınır koymayı öğrenmesi gerekir.'}

B = {
 'koc': dict(ad='Koç', tarih='21 Mart - 19 Nisan', element='ateş', nitelik='öncü', gezegen='Mars', simge='♈',
  giris='Zodyakın ilk burcu Koç, baharın başladığı günlerde doğanların burcu. Astrolojide yeni başlangıçların, cesaretin ve harekete geçmenin sembolü sayılır; yöneticisi savaş tanrısının adını taşıyan Mars. Koç için hayat bir yarış gibidir: beklemek yerine başlamayı, düşünüp durmak yerine denemeyi seçer.',
  guclu='Cesur, enerjik ve dürüsttür. Bir işe ilk girişen, gruba yön veren ve zor anlarda geri çekilmeyen kişi çoğu zaman bir Koç olur. Kin tutmaz; öfkesi ne kadar çabuk parlarsa o kadar çabuk geçer.',
  zayif='Sabırsızlığı en büyük zaafıdır. Bitirmeden yeni bir işe başlayabilir, düşünmeden konuşup sonra pişman olabilir. Rekabeti sevdiği için her tartışmayı kazanılması gereken bir maça çevirme eğilimi vardır.',
  ask='Koç aşkta avcıdır: beğendiğini açıkça belli eder ve ilk adımı atmaktan çekinmez. İlişkinin başındaki heyecan onun için çok değerlidir; rutin ve tekdüzelik ise en büyük düşmanı. Sadık ve tutkulu bir partnerdir, yeter ki ilişki ona nefes alacak alan bıraksın.',
  kadin='Koç kadını bağımsız, girişken ve kendinden emin biri olarak tanımlanır. Fikrini söylemekten çekinmez, hayatının kontrolünü başkasına bırakmayı sevmez. Ona yaklaşmak isteyenin dürüst ve doğrudan olması gerekir; oyunlar ve belirsizlik ilgisini çabuk söndürür.',
  erkek='Koç erkeği rekabetçi, korumacı ve hareketlidir. Spor, macera ve yeni deneyimler ona iyi gelir. Sevdiği kişi için kahramanlık yapmayı sever ama eleştirilmeye ya da kontrol edilmeye tahammülü azdır.',
  is_='Liderlik gerektiren, hızlı karar verilen ve rekabetin olduğu işlerde parlar: girişimcilik, satış, spor, acil müdahale gerektiren meslekler. Para konusunda cömert ve biraz aceleci olabilir; birikim yapmayı öğrenmesi gerekir.'),
 'boga': dict(ad='Boğa', tarih='20 Nisan - 20 Mayıs', element='toprak', nitelik='sabit', gezegen='Venüs', simge='♉',
  giris='Boğa, baharın en verimli günlerinde doğanların burcu. Toprak elementinden ve sabit nitelikten gelen bu burç, astrolojide istikrarın, sabrın ve güzelliğe düşkünlüğün sembolüdür. Yöneticisi aşk ve güzellik gezegeni Venüs olduğu için Boğa, hayatın keyifli yanlarına herkesten çok değer verir.',
  guclu='Sadık, güvenilir ve sabırlıdır. Bir işe başladığında sonuna kadar götürür, verdiği sözü tutar. Sakinliği çevresindekilere güven verir; kriz anında bile ayakları yere basar.',
  zayif='İnatçılığı meşhurdur. Bir kez karar verdiyse fikrini değiştirmek zordur ve değişime direnir. Konforuna düşkünlüğü bazen tembellik, bağlılığı bazen sahiplenme olarak görülebilir.',
  ask='Boğa aşkta acele etmez; önce güvenmek ister. Bağlandığında ise son derece sadık, şefkatli ve cömert bir partnerdir. Dokunmak, güzel bir yemek, ortak bir ev gibi somut ve duyusal şeyler onun sevgi dilidir.',
  kadin='Boğa kadını zarif, sakin ve kendi değerini bilen biri olarak tanımlanır. Güzel şeylerden, kaliteli eşyalardan ve huzurlu bir evden hoşlanır. Güven duyduğu kişiye karşı çok sıcak, güvenmediğine karşı mesafelidir.',
  erkek='Boğa erkeği sağlam, koruyucu ve geleneksel değerlere yakındır. Gösterişten çok istikrarı sever; ilişkide de işte de uzun vadeli düşünür. Sabrının da bir sınırı vardır: sınırı aşıldığında öfkesi kolay dinmez.',
  is_='Sabır, titizlik ve somut sonuç gerektiren işlerde başarılıdır: finans, bankacılık, gastronomi, tasarım, tarım ve gayrimenkul. Para konusunda temkinlidir; harcamayı da biriktirmeyi de bilir.'),
 'ikizler': dict(ad='İkizler', tarih='21 Mayıs - 20 Haziran', element='hava', nitelik='değişken', gezegen='Merkür', simge='♊',
  giris='İkizler, iletişimin ve merakın burcu. Hava elementinden ve değişken nitelikten gelir; yöneticisi tanrıların habercisi Merkür. Astrolojide fikirlerin, sözcüklerin ve bağlantıların sembolü sayılır. İkizler için dünya keşfedilecek bilgilerle ve tanışılacak insanlarla doludur.',
  guclu='Zeki, esprili ve uyumludur. Her ortama ayak uydurur, her konuda sohbet edebilir. Öğrenmeye açıktır ve aynı anda birçok işi idare edebilir.',
  zayif='Kararsızlığı ve çabuk sıkılması en sık söylenen zaaflarıdır. Bir konudan ötekine atlayabilir, duygularını derinlemesine konuşmak yerine espriye kaçabilir. Söz verip unutmak da ona yabancı değildir.',
  ask='İkizler aşkta önce zihin arar: onu güldüren, düşündüren ve sohbetinden sıkılmadığı biri. Kıskançlık ve aşırı sahiplenme onu kaçırır. İlişkiye merak ve sürpriz katan, ona alan tanıyan bir partnerle mutlu olur.',
  kadin='İkizler kadını konuşkan, meraklı ve çok yönlüdür. İlgi alanları geniştir, çevresi kalabalıktır. Monotonluktan hoşlanmaz; hayatında hep yeni bir proje, yeni bir fikir vardır.',
  erkek='İkizler erkeği esprili, sosyal ve hareketlidir. Fikir tartışmalarını sever, yeni şeyler denemekten çekinmez. Bağlanması zaman alabilir ama ilgisini canlı tutan biriyle sadık bir yol arkadaşı olur.',
  is_='İletişim, yazı, medya, eğitim, pazarlama, satış ve teknoloji gibi hızlı düşünme ve konuşma gerektiren alanlarda başarılıdır. Para konusunda değişkendir; düzenli bir bütçe onun için öğrenilmesi gereken bir beceri.'),
 'yengec': dict(ad='Yengeç', tarih='21 Haziran - 22 Temmuz', element='su', nitelik='öncü', gezegen='Ay', simge='♋',
  giris='Yengeç, yazın ilk günlerinde doğanların burcu. Su elementinden ve öncü nitelikten gelir, yöneticisi Ay. Astrolojide evin, ailenin ve duyguların sembolüdür. Simgesi olan yengeç gibi, dışarıdan sert bir kabuğun içinde çok hassas bir kalp taşır.',
  guclu='Şefkatli, koruyucu ve sadıktır. Sevdiklerini kollar, sezgileri güçlüdür ve insanların ne hissettiğini kolayca anlar. Aile ve arkadaşlık bağları onun için kutsaldır.',
  zayif='Alınganlığı ve geçmişe takılması zaaflarıdır. Kırıldığında kabuğuna çekilir, duygularını söylemek yerine bekler. Ruh hâli Ay gibi değişken olabilir.',
  ask='Yengeç aşkta yuva kurar. Güven duyduğu kişiye bütün kalbini açar; ilgi, özen ve küçük jestlerle sevgisini gösterir. Karşılığında da duygusal güvence ve sadakat bekler.',
  kadin='Yengeç kadını sıcak, anaç ve sezgiseldir. Evini sevgiyle döşer, sevdiklerine sofra kurmayı sever. Hassastır ama zor zamanlarda en güçlü kişi de çoğu zaman odur.',
  erkek='Yengeç erkeği koruyucu, duygusal ve ailesine düşkündür. Dışarıya mesafeli görünse de yakınlarına karşı çok şefkatlidir. Güvendiği biriyle uzun ve derin bir bağ kurar.',
  is_='İnsanlara bakım veren, güven gerektiren işlerde başarılıdır: sağlık, eğitim, psikoloji, gastronomi, insan kaynakları, emlak. Para konusunda tutumludur; geleceği ve ailesini düşünerek birikim yapar.'),
 'aslan': dict(ad='Aslan', tarih='23 Temmuz - 22 Ağustos', element='ateş', nitelik='sabit', gezegen='Güneş', simge='♌',
  giris='Aslan, yazın en sıcak günlerinde doğanların burcu ve zodyakta Güneş tarafından yönetilen tek burç. Ateş elementinden ve sabit nitelikten gelir. Astrolojide yaratıcılığın, cömertliğin ve sahnenin sembolüdür; Aslan bir odaya girdiğinde fark edilmemesi zordur.',
  guclu='Cömert, sıcakkanlı ve karizmatiktir. Sevdiklerini korur, onları her fırsatta yüceltir. Özgüveni ve yaratıcılığı çevresine de enerji verir.',
  zayif='Gururu ve ilgi görme ihtiyacı zaaflarıdır. Takdir görmediğinde kırılır, eleştiriyi kişisel algılayabilir. Bazen kontrolü elinde tutmak için fazla baskın olabilir.',
  ask='Aslan aşkta romantik ve cömerttir: sürpriz yapar, hediye verir, sevgisini herkesin önünde göstermekten çekinmez. Karşılığında hayranlık, sadakat ve takdir bekler. İlgisiz bir partner onun için en büyük hayal kırıklığıdır.',
  kadin='Aslan kadını göz alıcı, kendinden emin ve cömerttir. Stiline önem verir, sevdiği insanlar için elinden geleni yapar. Saygı görmediği yerde durmaz.',
  erkek='Aslan erkeği koruyucu, lider ruhlu ve gösterişi seven biridir. Sevdiği kişiye kraliçe gibi davranır; sadakat konusunda ise tavizsizdir. Gururu kırıldığında geri adım atması zordur.',
  is_='Sahne, liderlik ve yaratıcılık gerektiren işlerde parlar: sanat, oyunculuk, yöneticilik, organizasyon, moda. Para konusunda cömerttir, kaliteli ve gösterişli şeylere harcamayı sever.'),
 'basak': dict(ad='Başak', tarih='23 Ağustos - 22 Eylül', element='toprak', nitelik='değişken', gezegen='Merkür', simge='♍',
  giris='Başak, hasat mevsiminde doğanların burcu. Toprak elementinden ve değişken nitelikten gelir, yöneticisi Merkür. Astrolojide düzenin, emeğin ve ayrıntıya gösterilen özenin sembolüdür. Başak için iyi yapılmış bir iş, en güzel ödüldür.',
  guclu='Titiz, çalışkan ve yardımseverdir. Ayrıntıları kimse ondan iyi göremez; düzen kurar, sorun çözer. Sevdiklerine pratik yardımlarla destek olur.',
  zayif='Mükemmeliyetçiliği ve eleştirelliği zaaflarıdır. Hem kendine hem başkalarına karşı fazla sert olabilir, her şeyi fazla düşünür. Kaygı ve endişe ona yabancı değildir.',
  ask='Başak aşkta temkinlidir ve duygularını büyük sözlerle değil, düşünülmüş davranışlarla gösterir: hasta olduğunuzda çorba getiren, unuttuğunuz şeyi hatırlayan odur. Güven ve tutarlılık onun için şarttır.',
  kadin='Başak kadını zarif, düzenli ve zekidir. Sade ama özenli bir tarzı vardır. Sevdiklerine karşı sessizce fedakârdır; ama sınırlarını da net çizer.',
  erkek='Başak erkeği ciddi, güvenilir ve analitiktir. Duygularını göstermekte zorlanabilir ama ilgisi gerçektir. İşine de ilişkisine de emek verir.',
  is_='Analiz, düzen ve titizlik gerektiren işlerde başarılıdır: sağlık, eczacılık, muhasebe, editörlük, araştırma, yazılım. Para konusunda planlıdır; bütçe yapar ve gereksiz harcamadan kaçınır.'),
 'terazi': dict(ad='Terazi', tarih='23 Eylül - 22 Ekim', element='hava', nitelik='öncü', gezegen='Venüs', simge='♎',
  giris='Terazi, sonbaharın ilk günlerinde, gece ile gündüzün eşitlendiği dönemde doğanların burcu. Hava elementinden ve öncü nitelikten gelir, yöneticisi Venüs. Astrolojide dengenin, adaletin ve uyumun sembolüdür; simgesi zodyaktaki tek cansız nesne olan terazidir.',
  guclu='Zarif, diplomatik ve adildir. İnsanları bir araya getirir, çatışmaları yumuşatır. Estetik duygusu güçlüdür; güzel olanı hemen fark eder.',
  zayif='Kararsızlığı ve çatışmadan kaçması zaaflarıdır. Herkesi memnun etmeye çalışırken kendi isteklerini geri plana atabilir. Yalnız kalmakta zorlanır.',
  ask='Terazi aşkın burcudur: romantik jestleri, nezaketi ve uyum arayışıyla ilişkiyi güzelleştirir. Karşısındakiyle eşit, dengeli ve saygılı bir ilişki ister. Kaba davranış ve sürekli tartışma onu hızla uzaklaştırır.',
  kadin='Terazi kadını zarif, çekici ve sosyaldir. Güzel giyinmeyi, güzel mekânları ve güzel sohbetleri sever. Herkesle iyi geçinir ama adaletsizlik karşısında sesini çıkarır.',
  erkek='Terazi erkeği kibar, centilmen ve uyumludur. Kavgadan kaçar, uzlaşmayı tercih eder. Romantiktir; sevdiği kişiyi mutlu etmek için çaba gösterir.',
  is_='İnsan ilişkileri, estetik ve adalet gerektiren işlerde başarılıdır: hukuk, diplomasi, tasarım, moda, halkla ilişkiler, danışmanlık. Para konusunda güzel şeylere harcamayı sever, dengeyi bulmak için çaba gerekir.'),
 'akrep': dict(ad='Akrep', tarih='23 Ekim - 21 Kasım', element='su', nitelik='sabit', gezegen='Plüton (geleneksel olarak Mars)', simge='♏',
  giris='Akrep, sonbaharın ortasında doğanların burcu. Su elementinden ve sabit nitelikten gelir; modern astrolojide yöneticisi Plüton, geleneksel astrolojide Mars. Zodyakın en yoğun ve en gizemli burcu olarak bilinir: dönüşümün, tutkunun ve derinliğin sembolüdür.',
  guclu='Tutkulu, kararlı ve sadıktır. Bir şeye inandıysa sonuna kadar gider. Sezgileri güçlüdür; insanların söylemediklerini de görür. Sırları saklamakta ondan iyisi yoktur.',
  zayif='Kıskançlığı ve kolay affetmemesi zaaflarıdır. Güveni bir kez sarsıldığında eskiye dönmek zordur. Duygularını gizleme eğilimi onu soğuk ya da mesafeli gösterebilir.',
  ask='Akrep aşkta yarım yamalak sevmez: ya tamamen bağlanır ya hiç. Derin, yoğun ve sadık bir ilişki ister; karşısındakinden de aynı içtenliği bekler. Yüzeysellik ve yalan onun için affedilmez.',
  kadin='Akrep kadını gizemli, güçlü ve çekicidir. Kendi duygularını kolay açmaz ama karşısındakini çok iyi okur. Sevdiklerini sonuna kadar korur.',
  erkek='Akrep erkeği yoğun, kararlı ve koruyucudur. Sözünün eridir; güvendiği kişiye karşı son derece sadıktır. Kıskançlığı ilişkide dikkat edilmesi gereken noktadır.',
  is_='Araştırma, derinlemesine analiz ve strateji gerektiren işlerde başarılıdır: psikoloji, tıp, dedektiflik, finans, hukuk, bilimsel araştırma. Para konusunda stratejiktir; riskleri hesaplar.'),
 'yay': dict(ad='Yay', tarih='22 Kasım - 21 Aralık', element='ateş', nitelik='değişken', gezegen='Jüpiter', simge='♐',
  giris='Yay, sonbaharın son günlerinde doğanların burcu. Ateş elementinden ve değişken nitelikten gelir, yöneticisi şans ve genişleme gezegeni Jüpiter. Astrolojide seyahatin, felsefenin ve özgürlüğün sembolüdür; simgesi oku ufka çevrilmiş bir okçu.',
  guclu='İyimser, dürüst ve maceracıdır. Yeni yerler, yeni fikirler ve yeni insanlar onu besler. Neşesi ve mizahıyla çevresine enerji verir.',
  zayif='Özgürlüğüne düşkünlüğü ve bağlanmaktan çekinmesi zaaflarıdır. Dobralığı bazen kırıcı olabilir. Sabırsızlığı ve vaatlerini abartması da sık söylenen özelliklerindendir.',
  ask='Yay aşkta yol arkadaşı arar: onunla birlikte keşfeden, gülen ve onu kısıtlamayan biri. Kıskançlık ve kontrol onu kaçırır. Kendisine alan tanıyan bir partnerle sadık ve neşeli bir ilişki kurar.',
  kadin='Yay kadını özgür ruhlu, neşeli ve dürüsttür. Seyahat etmeyi, öğrenmeyi ve yeni deneyimleri sever. Sözünü sakınmaz; samimiyeti en büyük çekiciliğidir.',
  erkek='Yay erkeği maceracı, esprili ve iyimserdir. Planları büyüktür, hayalleri geniştir. Bağlanması zaman alabilir ama doğru kişiyle hayatı birlikte keşfetmekten keyif alır.',
  is_='Seyahat, eğitim, yayıncılık, akademi, turizm ve uluslararası işlerde başarılıdır. Para konusunda cömert ve biraz plansızdır; şansına güvenmeyi sever.'),
 'oglak': dict(ad='Oğlak', tarih='22 Aralık - 19 Ocak', element='toprak', nitelik='öncü', gezegen='Satürn', simge='♑',
  giris='Oğlak, kışın ilk günlerinde doğanların burcu. Toprak elementinden ve öncü nitelikten gelir, yöneticisi disiplin ve zaman gezegeni Satürn. Astrolojide hırsın, sorumluluğun ve sabırla zirveye tırmanmanın sembolüdür; simgesi dağ keçisidir.',
  guclu='Disiplinli, hırslı ve sorumluluk sahibidir. Uzun vadeli düşünür, hedefine adım adım ilerler. Güvenilirdir; verdiği sözü tutar.',
  zayif='Duygularını göstermekte zorlanması ve işe fazla gömülmesi zaaflarıdır. Bazen fazla ciddi, katı ya da kötümser görünebilir. Başarıyı her şeyin önüne koyabilir.',
  ask='Oğlak aşkta temkinlidir; güvenmeden açılmaz. Bir kez bağlandığında ise uzun vadeli düşünür, istikrarlı ve koruyucu bir partner olur. Sevgisini sözle değil, davranışla ve sorumluluk alarak gösterir.',
  kadin='Oğlak kadını güçlü, kararlı ve ayakları yere basan biridir. Kariyerine önem verir, kendi ayakları üzerinde durmak ister. Sevdiklerine sessizce ama sağlam bir şekilde destek olur.',
  erkek='Oğlak erkeği ciddi, güvenilir ve hırslıdır. Ailesine karşı sorumluluk duygusu güçlüdür. Duygularını göstermesi zaman alsa da sadakati sağlamdır.',
  is_='Yönetim, finans, mühendislik, hukuk, devlet kurumları ve uzun vadeli projelerde başarılıdır. Para konusunda en temkinli burçlardan biridir; birikim yapar, yatırım planlar.'),
 'kova': dict(ad='Kova', tarih='20 Ocak - 18 Şubat', element='hava', nitelik='sabit', gezegen='Uranüs (geleneksel olarak Satürn)', simge='♒',
  giris='Kova, kışın ortasında doğanların burcu. Hava elementinden ve sabit nitelikten gelir; modern astrolojide yöneticisi Uranüs, geleneksel astrolojide Satürn. Astrolojide yeniliğin, özgünlüğün ve toplumun sembolüdür. Kova, kalıplara sığmayı sevmez.',
  guclu='Özgün, bağımsız ve vizyonerdir. Yeni fikirlere açıktır, geleceği düşünür. Arkadaşlığa çok değer verir ve insanlara eşit davranır.',
  zayif='Mesafeli görünmesi ve duygusal konulardan kaçması zaaflarıdır. İnatçı olabilir; bir fikre bağlandığında değiştirmesi zordur. Bazen "farklı olmak" için farklı davrandığı söylenir.',
  ask='Kova aşkta önce dost olur. Özgürlüğüne saygı duyan, onunla fikir paylaşabilen ve onu değiştirmeye çalışmayan birine sadık kalır. Sahiplenici ve dram seven ilişkilerden uzak durur.',
  kadin='Kova kadını bağımsız, zeki ve sıra dışıdır. Kendi kurallarıyla yaşar, geniş bir arkadaş çevresi vardır. Duygularını açması zaman alsa da sadakati güçlüdür.',
  erkek='Kova erkeği özgün, idealist ve özgürlüğüne düşkündür. Entelektüel bağ onun için fiziksel çekimden önce gelir. Arkadaşı olmadan sevgilisi olmayı pek bilmez.',
  is_='Teknoloji, bilim, mühendislik, sosyal girişimcilik ve yenilik gerektiren işlerde başarılıdır. Para konusunda pek geleneksel değildir; parayı bir amaç değil araç olarak görür.'),
 'balik': dict(ad='Balık', tarih='19 Şubat - 20 Mart', element='su', nitelik='değişken', gezegen='Neptün (geleneksel olarak Jüpiter)', simge='♓',
  giris='Balık, zodyakın son burcu ve kışın son günlerinde doğanların burcu. Su elementinden ve değişken nitelikten gelir; modern astrolojide yöneticisi Neptün, geleneksel astrolojide Jüpiter. Astrolojide hayal gücünün, sezginin ve şefkatin sembolüdür; simgesi zıt yönlere yüzen iki balıktır.',
  guclu='Şefkatli, yaratıcı ve sezgiseldir. Başkalarının acısını kendi acısı gibi hisseder; sanata ve müziğe yatkındır. Hoşgörüsü ve anlayışı çevresine huzur verir.',
  zayif='Gerçeklerden kaçması ve sınır koymakta zorlanması zaaflarıdır. Fazla fedakâr olabilir, kolay etkilenebilir. Kararsızlık ve dalgınlık da ona yabancı değildir.',
  ask='Balık aşkta romantik ve fedakârdır. Sevdiğini idealize eder, onun için çok şeyden vazgeçebilir. Sezgileriyle partnerini anlar; karşılığında nazik, sabırlı ve duygusal olarak güvenli bir ilişki ister.',
  kadin='Balık kadını hassas, romantik ve yaratıcıdır. Hayalleri geniştir, empati yeteneği güçlüdür. Sevdiklerine karşı son derece şefkatlidir; kendini korumayı ise öğrenmesi gerekir.',
  erkek='Balık erkeği duygusal, nazik ve hayalperesttir. Sanata ve güzelliğe düşkündür. Sevdiği kişiye karşı sadık ve fedakârdır; çatışmadan kaçma eğilimi vardır.',
  is_='Sanat, müzik, sağlık, psikoloji, sosyal hizmet ve yaratıcılık gerektiren işlerde başarılıdır. Para konusunda pek planlı değildir; düzenli bir bütçe onun için önemli bir destek olur.'),
}

def yazi(slug, b):
    s = siralama[slug]
    iyi, zor = s[:3], s[-2:]
    l = lambda x: f'<a href="{S}/burc-uyumu/{x["cift"]}">{b["ad"]} ve {x["ad"]} uyumu</a> (%{x["g"]})'
    h = f'''<p>{b["giris"]}</p>

<p><strong>{b["ad"]} burcu tarihleri:</strong> {b["tarih"]}. Element: {b["element"]}. Nitelik: {b["nitelik"]}. Yönetici gezegen: {b["gezegen"]}. Sembol: {b["simge"]}</p>

<h2>{b["ad"]} burcunun olumlu özellikleri</h2>
<p>{b["guclu"]}</p>

<h2>{b["ad"]} burcunun olumsuz özellikleri</h2>
<p>{b["zayif"]}</p>

<h2>{b["ad"]} burcu aşkta nasıldır?</h2>
<p>{b["ask"]}</p>

<h2>{b["ad"]} kadını</h2>
<p>{b["kadin"]}</p>

<h2>{b["ad"]} erkeği</h2>
<p>{b["erkek"]}</p>

<h2>{b["ad"]} burcu arkadaşlıkta</h2>
<p>{ARK[slug]}</p>

<h2>{b["ad"]} burcu iş hayatında ve parayla ilişkisi</h2>
<p>{b["is_"]}</p>

<h2>{b["ad"]} burcu en çok hangi burçlarla uyumlu?</h2>
<p>Astrolojinin geleneksel ilkelerine göre {b["ad"]} burcunun en uyumlu eşleşmeleri şunlar:</p>
<ul>
{chr(10).join(f"<li>{l(x)}</li>" for x in iyi)}
</ul>
<p>En çok emek isteyen eşleşmeler ise {l(zor[0])} ve {l(zor[1])}. {b["ad"]} burcunun 12 burçla uyumunun tamamını <a href="{S}/burc-uyumu/{slug}">{b["ad"]} burcu uyumu</a> sayfasında görebilir, iki burcu <a href="{S}/burc-uyumu">burç uyumu hesaplama</a> aracıyla karşılaştırabilirsin.</p>

<h2>Sık sorulanlar</h2>
<h3>{b["ad"]} burcu hangi tarihler arasındadır?</h3>
<p>{b["ad"]} burcu {b["tarih"]} tarihleri arasında doğanları kapsar. Güneş'in burca giriş günü yıldan yıla bir gün oynayabilir; sınır tarihlerde doğanların doğum saatine göre burcu değişebilir.</p>
<h3>{b["ad"]} burcunun elementi ve yöneticisi nedir?</h3>
<p>{b["ad"]} bir {b["element"]} burcudur, niteliği {b["nitelik"]}, yönetici gezegeni {b["gezegen"]}.</p>
<h3>{b["ad"]} burcu en çok hangi burçla anlaşır?</h3>
<p>Geleneksel astrolojiye göre en uyumlu eşleşmesi {iyi[0]["ad"]} burcudur; {iyi[1]["ad"]} ve {iyi[2]["ad"]} de onu takip eder.</p>

<p><em>Burç yorumları Batı astrolojisinin geleneksel tanımlarına dayanır ve eğlence amaçlıdır. Kimse yalnızca burcundan ibaret değildir.</em></p>
'''
    return h

yazilar = []
for slug, b in B.items():
    c = yazi(slug, b)
    assert '—' not in c
    yazilar.append({
        'slug': f'{slug}-burcu-ozellikleri',
        'title': f'{b["ad"]} Burcu Özellikleri: Kadını, Erkeği, Aşkta ve İş Hayatında',
        'content': c,
        'excerpt': f'{b["ad"]} burcu ({b["tarih"]}) nasıldır? Olumlu ve olumsuz özellikleri, {b["ad"]} kadını ve erkeği, aşkta, iş hayatında ve en uyumlu olduğu burçlar.',
        'category': 'astroloji', 'cover_url': None, 'read_time': 4,
        'meta_title': f'{b["ad"]} Burcu Özellikleri: Kadını, Erkeği, Aşkta',
        'meta_description': f'{b["ad"]} burcu özellikleri ({b["tarih"]}): olumlu ve olumsuz yanları, {b["ad"]} kadını ve erkeği, aşkta nasıldır, iş hayatı ve en uyumlu burçlar.',
        'author_name': 'The Cultiva', 'published': True,
    })
    print(slug, len(re.sub('<[^>]+>', '', c).split()), 'kelime')
json.dump({'yazilar': yazilar}, open(__file__.replace('.py', '.json'), 'w'), ensure_ascii=False)
