// Google'da 5-10. sırada gezinen dizi testlerini güçlendirme (Aralık 2026).
// Adres, id ve çözülme sayısı korunur (/api/quiz-replace). Başlık arama sorgusuyla hizalandı.
// node scripts/dizi-testleri-yenileme.js -> dizi-testleri-yenileme.json
const K = (text, pairs, hint = '') => ({ text, hint, options: pairs.map(([t, k]) => ({ text: t, outcome_key: k })) })
const dondur = (sorular, anahtarlar) => sorular.map(([text, map], qi) => {
  const pairs = anahtarlar.filter(k => map[k]).map(k => [map[k], k])
  const r = (qi * 5) % pairs.length
  return K(text, [...pairs.slice(r), ...pairs.slice(0, r)])
})

/* ---------- Yaprak Dökümü ---------- */
const YD = ['ali', 'hay', 'sev', 'fer', 'ley', 'nec', 'fik', 'ays']
const yaprak = { slug: 'yaprak-dokumu-nde-hangi-karaktersin',
  title: 'Hangi Yaprak Dökümü Karakterisin?',
  description: 'Hangi Yaprak Dökümü karakterisin? Tekin ailesinin sekiz üyesi arasından sana en çok benzeyeni bul: Ali Rıza Bey, Hayriye, Şevket, Ferhunde, Leyla, Necla, Fikret ya da Ayşe. 12 soruluk kişilik testi.',
  questions: dondur([
    ['Bir pazar sabahı evde ne yapıyorsun?', { ali: 'Gazetemi okuyup çayımı içiyorum', hay: 'Akşam gelecek misafirler için hazırlık yapıyorum', sev: 'Hafta içi yorgunluğunu atıp kimseye karışmıyorum', fer: 'Komşularda ne olup bittiğini öğreniyorum', ley: 'Vitrinlere bakmak için şehre iniyorum', nec: 'Yeni tanıştığım insanlarla brunch planlıyorum', fik: 'Evin bütün işlerini toparlıyorum', ays: 'Sevdiğim biriyle telefonda saatlerce konuşuyorum' }],
    ['Para hakkında ne düşünüyorsun?', { ali: 'Alın teriyle kazanılmayan para bereketsizdir', hay: 'Elâlem ne der, gösterişsiz olmaz', sev: 'Yetmiyor, hep bir yerden açık veriyor', fer: 'Doğru kişiyi bulursan para kendiliğinden gelir', ley: 'Para her kapıyı açar', nec: 'Para özgürlüktür, ben özgür olacağım', fik: 'Çalışırsın, kazanırsın, kimseye muhtaç olmazsın', ays: 'Aşk varsa gerisi önemli değil' }],
    ['Ailende bir kriz çıktı. Ne yaparsın?', { ali: 'Herkesi masaya toplar, doğruyu söylerim', hay: 'Önce kimse duymasın diye uğraşırım', sev: 'Ne yapacağımı bilemeden ortada kalırım', fer: 'Kimin tarafında durmam gerektiğini hesaplarım', ley: 'Kendi işime bakarım, beni ilgilendirmez', nec: 'Bunu fırsata çevirmenin yolunu ararım', fik: 'Kolları sıvayıp sorunu çözerim', ays: 'Ağlarım ama herkesin barışmasını isterim' }],
    ['En büyük zaafın ne?', { ali: 'Gururum', hay: 'Başkalarının ne düşündüğü', sev: 'Hayır diyememek', fer: 'Kıskançlık', ley: 'Lüks ve rahat bir hayat', nec: 'Hırs', fik: 'Fazla dürüst olmak', ays: 'Saflık' }],
    ['Bir arkadaşın sana sırrını verdi. Ne olur?', { ali: 'Mezara kadar götürürüm', hay: 'Belki bir iki kişiye söylerim, ama kötü niyetle değil', sev: 'Unuturum aslında, aklım başka yerde', fer: 'Doğru zamanda kullanırım', ley: 'Sırrı dinlerken ben de kendi derdimi anlatırım', nec: 'Beni ilgilendirmiyorsa umursamam', fik: 'Saklarım, ama yanlış bir şeyse uyarırım', ays: 'Saklarım ve onun için endişelenirim' }],
    ['Hangi meslek sana uyar?', { ali: 'Memur, emekliliği şerefle bekleyen', hay: 'Ev hanımı ama mahallenin gayri resmi başkanı', sev: 'Bankacı', fer: 'Halkla ilişkiler uzmanı', ley: 'Moda ya da lüks sektörü', nec: 'Kendi şirketinin patronu', fik: 'Öğretmen ya da doktor', ays: 'Şarkıcı ya da sanatçı' }],
    ['Aşkta nasılsın?', { ali: 'Tek eşli, sadık ve ağırbaşlı', hay: 'Aile için evlenilir, aşk sonra gelir', sev: 'Âşık olunca gözüm hiçbir şeyi görmez', fer: 'Sevdiğimi elde etmek için her yolu denerim', ley: 'Beni rahat ettirecek birini seçerim', nec: 'Aşk benim için ikinci planda', fik: 'Ayakları yere basan, saygılı bir ilişki isterim', ays: 'Romantik ve tutkulu, dizilerdeki gibi' }],
    ['İnsanlar seni nasıl görüyor?', { ali: 'Sert ama adil', hay: 'Biraz kontrolcü, ama iyi niyetli', sev: 'İyi kalpli ama zayıf', fer: 'Çekici ve tehlikeli', ley: 'Havalı, biraz da soğuk', nec: 'Cesur, biraz fazla cüretkâr', fik: 'Güvenilir ve güçlü', ays: 'Tatlı ve masum' }],
    ['Bir davete gidiyorsun. Ne giyiyorsun?', { ali: 'Ütülü takım elbise, kravat şart', hay: 'En iyi elbisem, en iyi takılarım', sev: 'Eşim ne derse', fer: 'Herkesin dönüp bakacağı bir şey', ley: 'Pahalı bir marka, logosu görünür olsun', nec: 'Cesur ve dikkat çekici', fik: 'Sade, şık ve rahat', ays: 'Pastel renkler, uçuşan bir elbise' }],
    ['Hangi söz sana daha yakın?', { ali: 'Eğilmeyen baş kesilmez', hay: 'Komşu komşunun külüne muhtaçtır', sev: 'Bir dakika, düşüneyim', fer: 'Hayat bir satranç oyunu', ley: 'Bir kere yaşıyoruz', nec: 'Kaybedecek bir şeyim yok', fik: 'Doğru söyleyeni dokuz köyden kovarlar, olsun', ays: 'Aşk her şeyi yener' }],
    ['Hayattaki en büyük hedefin?', { ali: 'Çocuklarımın namuslu birer insan olması', hay: 'Ailemin toplumda saygın bir yeri olması', sev: 'Herkesi memnun edebilmek', fer: 'Bu evde söz sahibi olmak', ley: 'Zengin ve rahat bir hayat', nec: 'Kimseye muhtaç olmadan zirveye çıkmak', fik: 'Kendi ayaklarım üzerinde durmak', ays: 'Sevdiğim insanla mutlu bir yuva' }],
    ['Son soru: bir yaprak olsaydın?', { ali: 'Dalına son ana kadar tutunan', hay: 'Rüzgârın yönünü kollayan', sev: 'Hangi yöne uçtuğunu bilmeyen', fer: 'Başka yaprakları da peşinden sürükleyen', ley: 'En parlak renkte düşen', nec: 'Ağaçtan ilk kopan', fik: 'Yere düşse de dimdik duran', ays: 'Rüzgârla dans eden' }],
  ], YD),
  outcomes: [
    { key: 'ali', title: 'Ali Rıza Bey', color: '#5b4a3a', description: 'İlkelerin senin omurgan; alnının akıyla yaşamak her şeyden önce geliyor. Değerlerin uğruna yalnız kalmayı bile göze alırsın. Gururun bazen seni zor durumda bırakıyor, ama kimse senin dürüstlüğünü sorgulayamıyor. Tekin ailesinin direği, yaprakları birer birer düşerken ayakta kalmaya çalışan gövde sensin.' },
    { key: 'hay', title: 'Hayriye Hanım', color: '#8b5a4a', description: 'Aileni seviyorsun, ama elâlemin ne diyeceği de senin için çok önemli. Evin düzeni, misafirler, görünüş, hepsi senden soruluyor. Bazen çocuklarının hırslarına fazla göz yumuyorsun. Ama her şeyi aileni korumak için yaptığına inanıyorsun.' },
    { key: 'sev', title: 'Şevket', color: '#6b6b70', description: 'İyi niyetlisin, çalışkansın, ama hayır demek senin için çok zor. Sevdiğin insanlar seni kolayca yönlendirebiliyor ve sonra kendini iki ateş arasında buluyorsun. Biraz daha kendi kararlarını versen, hayat sana çok daha kolay gelecek.' },
    { key: 'fer', title: 'Ferhunde', color: '#6b1f3a', description: 'Bir evin havasını tek bir akşamda değiştirebilirsin. Kimin neye ihtiyacı olduğunu sezersin ve bunu nasıl kullanacağını iyi bilirsin. Seni sevmeyenler bile senden etkilenmeden edemiyor. Hırsın güçlü, ama zekân ondan da güçlü.' },
    { key: 'ley', title: 'Leyla', color: '#a3573a', description: 'Güzel şeyleri seviyorsun ve bunu saklamıyorsun. Konfor, şıklık, iyi bir hayat; bunlar senin için vazgeçilmez. Bazen bu isteklerin seni zor kararlara itiyor. Ama kimse senin yaşama sevincini ve cesaretini elinden alamıyor.' },
    { key: 'nec', title: 'Necla', color: '#8b2635', description: 'Hayatı küçük yaşamayı reddediyorsun. Parlak şeylere, yüksek hedeflere açsın ve kimseden izin almıyorsun. Cesaretin bazen pahalıya patlıyor ama kimse senin sıkıcı olduğunu söyleyemez. Ailenin kurallarına sığmayan yaprak sensin.' },
    { key: 'fik', title: 'Fikret', color: '#3f6b4a', description: 'Ailenin taşıyıcı kolonu sensin. Doğruyu söylemekten çekinmediğin için bazen sert bulunuyorsun. Ama kriz anında herkes senin kapını çalıyor. Kimseye muhtaç olmadan, kendi emeğinle ayakta durmak senin için her şeyden değerli.' },
    { key: 'ays', title: 'Ayşe', color: '#c48a9a', description: 'Tatlı, romantik ve kalbi kocaman. İnsanların iyi tarafını görmek istiyorsun ve sevdiğin için her şeyi yaparsın. Bu saflık bazen seni kırılgan kılıyor. Ama ailenin en sıcak, en sevgi dolu üyesi büyük ihtimalle sensin.' },
  ] }

/* ---------- Friends ---------- */
const FR = ['rac', 'ros', 'mon', 'cha', 'joe', 'pho']
const friends = { slug: 'hangi-friends-karakterisin',
  title: 'Hangi Friends Karakterisin?',
  description: 'Hangi Friends karakterisin: Rachel, Ross, Monica, Chandler, Joey ya da Phoebe? 12 soruda Central Perk\'teki yerini bul. Altı karakterin hepsi var.',
  questions: dondur([
    ['Central Perk\'te ne sipariş edersin?', { rac: 'Yağsız süt köpüklü latte', ros: 'Sade kahve, ve dinozorlar hakkında bir sohbet', mon: 'Kahve, ama bardağın altına peçete koyarak', cha: 'Kahve ve ironik bir yorum', joe: 'Kahve ve menüdeki her kurabiye', pho: 'Bitki çayı ve bir şarkı' }],
    ['Cuma akşamı planın?', { rac: 'Yeni aldığım kıyafetle dışarı çıkmak', ros: 'Bir belgesel izlemek', mon: 'Herkese yemek yapmak', cha: 'Kanepede maç ve espri', joe: 'Pizza, sadece benim için', pho: 'Gizemli bir kafede masaj ve müzik' }],
    ['Arkadaş grubunda senin rolün?', { rac: 'Stil danışmanı', ros: 'Her şeyi açıklayan bilgili', mon: 'Ev sahibi ve organizatör', cha: 'Espri makinesi', joe: 'Herkesin sevdiği kalbi büyük', pho: 'Beklenmedik bilgelikler söyleyen tuhaf olan' }],
    ['Bir tartışmada ne yaparsın?', { rac: 'Kendimi savunurum, haklıysam asla geri adım atmam', ros: 'Teknik olarak haklı olduğumu kanıtlarım', mon: 'Kazanana kadar bırakmam', cha: 'Espri yaparak konuyu değiştiririm', joe: 'Ne tartışıldığını tam anlamam ama yanındayım', pho: 'Herkesi şaşırtan bir şey söyleyip bitiririm' }],
    ['Hangi iş sana uyar?', { rac: 'Moda sektörü', ros: 'Müzede ya da üniversitede bilim insanı', mon: 'Şef', cha: 'Kimsenin tam anlamadığı bir ofis işi', joe: 'Oyuncu', pho: 'Masöz ve sokak müzisyeni' }],
    ['En büyük korkun?', { rac: 'Sıkıcı bir hayat', ros: 'Bir boşanma daha', mon: 'Dağınıklık', cha: 'Bağlanmak', joe: 'Yemeksiz kalmak', pho: 'Sıradan olmak' }],
    ['İlişkide nasılsın?', { rac: 'Romantik ama kendi kariyerimi de bırakmam', ros: 'Çok bağlanırım, fazla bile', mon: 'Her şeyi planlarım, düğünü bile', cha: 'Önce korkarım, sonra en iyi partner olurum', joe: 'Flörtte iyiyim, ciddiyette yeniyim', pho: 'Kimseye benzemeyen biriyle, kimseye benzemeyen bir ilişki' }],
    ['Sana bir hediye alınsa?', { rac: 'Tasarım bir çanta', ros: 'Bir fosil', mon: 'Profesyonel mutfak bıçak seti', cha: 'Komik bir kupa', joe: 'Bir yıllık sandviç', pho: 'İkinci el bir gitar' }],
    ['Evin nasıl?', { rac: 'Şık ama biraz dağınık', ros: 'Kitaplar ve bilimsel objelerle dolu', mon: 'Kusursuz temiz, her şeyin yeri belli', cha: 'Kanepeler ve bir masa futbolu', joe: 'Buzdolabı dolu, gerisi önemsiz', pho: 'Renkli, eklektik, biraz büyülü' }],
    ['Hangi söz sana daha yakın?', { rac: 'Kendi ayaklarımın üstünde durmayı öğrendim', ros: 'Aslında ara vermiştik!', mon: 'Ben hallederim', cha: 'Espri yapmazsam ne yapacağımı bilmiyorum', joe: 'Yemeğimi paylaşmam', pho: 'Evren bana bir işaret gönderiyor' }],
    ['Bir doğum günü partisinde sen?', { rac: 'En iyi giyinen', ros: 'Konuşmasıyla herkesi biraz sıkan', mon: 'Partiyi organize eden', cha: 'Konuşmayı esprilerle kurtaran', joe: 'Pastanın başında bekleyen', pho: 'Doğum günü şarkısını kendi bestesiyle söyleyen' }],
    ['Son soru: arkadaşlık senin için ne?', { rac: 'İkinci şanslar', ros: 'Her şeyi paylaşmak', mon: 'Aile', cha: 'Birlikte gülmek', joe: 'Her zaman yanında olmak', pho: 'Seçtiğin aile' }],
  ], FR),
  outcomes: [
    { key: 'rac', title: 'Rachel Green', color: '#b5576b', description: 'Hayatına kendi kararlarınla yön vermeyi öğrenen birisin. Tarzın var, cesaretin var ve yeniden başlamaktan korkmuyorsun. İlk sezonda bir kafede garsonluk yapan Rachel, sonunda modada kariyer yaptı. Senin de en büyük gücün değişebilmen.' },
    { key: 'ros', title: 'Ross Geller', color: '#5b6b7a', description: 'Meraklı, bilgili ve kalbi çok büyük, ama biraz fazla. Sevdiğin şeyler hakkında saatlerce konuşabilirsin; dinozorlar gibi. Romantiksin, bazen fazla bağlanıyorsun. Ama kimse senin kadar içten sevemez.' },
    { key: 'mon', title: 'Monica Geller', color: '#3b4f8c', description: 'Kontrol sende olsun istersin ve haklısın, çünkü sen yaptığında gerçekten daha iyi oluyor. Rekabetçisin, titizsin ve arkadaş grubunun görünmez omurgasısın. Herkes senin evinde toplanır, çünkü sen en iyi ev sahibisin.' },
    { key: 'cha', title: 'Chandler Bing', color: '#7a5a2a', description: 'Sarkazm senin savunma mekanizman. Ortam gerildiğinde ilk espriyi sen yaparsın ve genelde işe yarar. Bağlanmaktan korkarsın ama bir kez bağlandın mı en sadık insan sen olursun. Kimse ne iş yaptığını bilmiyor ama herkes seni seviyor.' },
    { key: 'joe', title: 'Joey Tribbiani', color: '#a3573a', description: 'Kalbi en büyük olan sensin. Karmaşık düşünmezsin, sevdiğin insanın yanında olursun ve bu yeterlidir. Herkesin en sadık arkadaşısın. Ama yemeğini paylaşmazsın, o ayrı.' },
    { key: 'pho', title: 'Phoebe Buffay', color: '#6b8a3a', description: 'Kimse seni bir kalıba sokamaz ve sen de bunu umursamazsın. Tuhaf, özgür ve beklenmedik biçimde bilgesin. Zor bir geçmişten gelsen de dünyaya hep iyimser bakıyorsun. Grubun en dürüst insanı büyük ihtimalle sensin.' },
  ] }

/* ---------- Kurtlar Vadisi ---------- */
const KV = ['pol', 'mem', 'abd', 'cak', 'ram', 'eli']
const kurtlar = { slug: 'hangi-kurtlar-vadisi-karakterisin',
  title: 'Hangi Kurtlar Vadisi Karakterisin?',
  description: 'Hangi Kurtlar Vadisi karakterisin: Polat Alemdar, Memati, Abdülhey, Süleyman Çakır, Ramiz Dayı ya da Elif? 12 soruda vadide hangi masada oturacağını bul.',
  questions: dondur([
    ['Bir sorunla karşılaştın. İlk ne yaparsın?', { pol: 'Sessizce plan yaparım, sonra harekete geçerim', mem: 'Hemen üstüne giderim', abd: 'Önce bir espri, sonra arkadaşımın yanında yerimi alırım', cak: 'Kimseye haber vermeden kendi yöntemimle çözerim', ram: 'Herkesin hamlesini bekler, sonra son sözü söylerim', eli: 'Doğru olanı yapmak için sesimi yükseltirim' }],
    ['Arkadaşlık senin için ne?', { pol: 'Sorumluluk', mem: 'Kardeşlik, ölümüne', abd: 'Her şey', cak: 'Güvendiğin tek bir kişi yeter', ram: 'Saygı ve hesap', eli: 'Güven ve sadakat' }],
    ['Hangi silah senin tarzın?', { pol: 'Akıl', mem: 'Yumruğum', abd: 'Esprilerim', cak: 'Sabır ve soğukkanlılık', ram: 'Herkesin bildiği ama kimsenin söylemediği sırlar', eli: 'Cesaret' }],
    ['Bir masada nereye oturursun?', { pol: 'Kapıyı gören köşeye', mem: 'Arkadaşımın sağına', abd: 'Yemeğe en yakın yere', cak: 'Kimsenin dikkat etmediği bir yere', ram: 'Masanın başına', eli: 'Herkesi görebileceğim yere' }],
    ['Öfkelendiğinde?', { pol: 'Hiç belli etmem, gözlerimden anlarsın', mem: 'Ortalık yıkılır', abd: 'Kısa sürer, sonra acıkırım', cak: 'Unutmam, zamanı gelince öderim', ram: 'Sakin bir sesle tehdit ederim', eli: 'Doğrudan söylerim' }],
    ['En büyük zaafın?', { pol: 'Her yükü tek başıma taşımaya çalışmak', mem: 'Düşünmeden hareket etmek', abd: 'Yemek', cak: 'Kimseye tam güvenememek', ram: 'Güç', eli: 'Sevdiğim insanlar' }],
    ['Bir haber aldın: biri sana ihanet etti. Ne yaparsın?', { pol: 'Sessiz kalırım, ama artık hiçbir şey eskisi gibi olmaz', mem: 'Hesap sorarım, hemen', abd: 'Üzülürüm ama dostlarımın yanında olmaya devam ederim', cak: 'Zaten beklenmedik değildi', ram: 'Herkese örnek olacak bir ders veririm', eli: 'Yüzüne söylerim' }],
    ['Senin için güç nedir?', { pol: 'Devletim ve milletim için çalışabilmek', mem: 'Kardeşimi koruyabilmek', abd: 'Ortamı neşelendirebilmek', cak: 'Kimseye muhtaç olmamak', ram: 'Herkesin bana hesap vermesi', eli: 'Doğru bildiğimden vazgeçmemek' }],
    ['Bir sır tutman gerekiyor. Ne olur?', { pol: 'Mezara kadar götürürüm', mem: 'Tutarım ama yüzümden anlaşılır', abd: 'Ağzımdan kaçabilir, ama kötü niyetle değil', cak: 'Kimse bilmez, sen bile unutursun', ram: 'Tutarım ve bir gün işime yarar', eli: 'Tutarım ama içim rahat etmez' }],
    ['Hangi söz sana daha yakın?', { pol: 'Az konuş, çok iş yap', mem: 'Kardeşim için ateşe girerim', abd: 'Gülmeyen adama güvenme', cak: 'Bu dünyada herkes yalnızdır', ram: 'Vadide her şeyin bir bedeli var', eli: 'Sevgi her şeyden güçlüdür' }],
    ['Boş bir günün olsa?', { pol: 'Bütün gün düşünürüm, kimseyle konuşmam', mem: 'Arkadaşlarla buluşup dertleşirim', abd: 'Uzun bir kahvaltı, uzun bir öğle yemeği', cak: 'Yalnız kalırım, kimse nerede olduğumu bilmez', ram: 'Masamda oturur, gelenleri dinlerim', eli: 'Sevdiğim insanlarla zaman geçiririm' }],
    ['Son soru: vadide senin rolün?', { pol: 'Lider', mem: 'Sağ kol', abd: 'Kalbi', cak: 'Kimsenin çözemediği gölge', ram: 'Baba', eli: 'Vicdanı' }],
  ], KV),
  outcomes: [
    { key: 'pol', title: 'Polat Alemdar', color: '#2b2633', description: 'Az konuşur, çok iş yaparsın ve sözünden dönmezsin. Kriz anında herkesin baktığı kişi sensin. Duygularını göstermezsin ama sorumluluk duygun çok güçlü. Tek kusurun her yükü tek başına taşımaya çalışman.' },
    { key: 'mem', title: 'Memati Baş', color: '#7a3f1f', description: 'Sadakatin sınır tanımıyor, arkadaşın için ateşe girersin. Öfken çabuk parlıyor ama kalbin ondan da hızlı. Bir kez kardeşim dediğinden vazgeçmezsin. Senin yanında kimse kendini yalnız hissetmez.' },
    { key: 'abd', title: 'Abdülhey Çoban', color: '#8b6b1f', description: 'En gergin ortamı tek bir lafla yumuşatırsın. Herkes seni hafife alır, oysa kimse senin kadar sadık değildir. Ekibin kalbi ve neşesi sensin. Ve evet, her zaman açsın.' },
    { key: 'cak', title: 'Süleyman Çakır', color: '#3b4a5b', description: 'Kimse senin ne düşündüğünü tam bilemez. Soğukkanlısın, kendi kurallarınla yaşarsın ve kimseye kolay kolay güvenmezsin. Gölgede kalmayı seviyorsun, ama hamleni yaptığında herkes seni konuşur.' },
    { key: 'ram', title: 'Ramiz Dayı', color: '#5b4a3a', description: 'Masadaki herkesin hamlesini sen daha zar atılmadan bilirsin. Sabır en büyük silahın; acele eden kaybeder. Herkes sana saygı duyar, biraz da çekinir. Vadide son sözü söyleyen sensin.' },
    { key: 'eli', title: 'Elif Eylül', color: '#8b2635', description: 'Cesur, dürüst ve vicdanlısın. Doğru bildiğini söylemekten korkmazsın, bedeli ne olursa olsun. Sevdiğin insanlar için her şeyi göze alırsın. Sert bir dünyada insan kalmayı başaran sensin.' },
  ] }

const TESTLER = [yaprak, friends, kurtlar]
for (const t of TESTLER) {
  const say = Object.fromEntries(t.outcomes.map(o => [o.key, 0]))
  for (const q of t.questions) for (const o of q.options) say[o.outcome_key]++
  console.log(t.slug, t.questions.length, 'soru', JSON.stringify(say), /—/.test(JSON.stringify(t)) ? 'EMDASH' : '')
}
require('fs').writeFileSync(__dirname + '/dizi-testleri-yenileme.json', JSON.stringify(TESTLER))
