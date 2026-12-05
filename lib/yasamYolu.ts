/*
  Yaşam yolu sayısı (numeroloji). /yasam-yolu-sayisi hesaplayıcı, /yasam-yolu-sayisi/<1-9, 11, 22, 33>.
  Yöntem (en yaygın): gün, ay ve yıl ayrı ayrı tek basamağa indirilir (11, 22 ve 33 korunur),
  sonra toplanır ve yine indirgenir; usta sayılar (11, 22, 33) bölünmez.
  Bu yöntem, bütün rakamları tek seferde toplamaktan farklı olarak usta sayıları kaybetmez.
*/

export type YasamYolu = {
  no: number; ad: string; slug: string; anahtar: string[]
  ozet: string; ask: string; kariyer: string; guclu: string[]; zorluk: string[]; uyumlu: number[]
}

export const SAYILAR: YasamYolu[] = [
  { no: 1, ad: 'Lider', slug: '1', anahtar: ['bağımsızlık', 'öncülük', 'irade', 'cesaret'],
    ozet: 'Yaşam yolu sayısı 1 olanlar öncüdür. Kendi yolunu çizmek, bir işi başlatmak ve başkalarının peşinden gitmek yerine öne geçmek isterler. Kararlı, cesur ve bağımsızdırlar; bir fikre inandıklarında onu hayata geçirmeden durmazlar.',
    ask: 'Aşkta tutkulu ve koruyucudur, ama özgürlüğüne düşkündür. Kendini kanıtlamış, kendi ayakları üzerinde duran partnerlerden etkilenir. Kontrolü paylaşmayı öğrendiğinde ilişkileri çok güçlenir.',
    kariyer: 'Girişimcilik, yöneticilik, kendi işini kurmak ve yenilik gerektiren alanlar. Birinin altında, sıkı kurallarla çalışmak 1\'i çabuk yorar.',
    guclu: ['Kararlılık', 'Özgüven', 'Yaratıcı fikirler', 'Liderlik'], zorluk: ['İnatçılık', 'Sabırsızlık', 'Yardım istemekte zorlanmak'], uyumlu: [3, 5, 6] },
  { no: 2, ad: 'Arabulucu', slug: '2', anahtar: ['uyum', 'diplomasi', 'duyarlılık', 'işbirliği'],
    ozet: 'Yaşam yolu sayısı 2 olanlar uyum ve işbirliği insanıdır. İnsanları bir araya getirir, gerginlikleri yumuşatır ve başkalarının ne hissettiğini kolayca sezerler. Sahnenin ortasından çok perde arkasında parlarlar.',
    ask: 'Romantik, sadık ve şefkatlidir. İlişkide uyum ve yakınlık her şeydir; çatışmadan kaçınmak için kendi ihtiyaçlarını geri plana atabilir. Kendini de sevmeyi öğrendiğinde en güzel ilişkileri kurar.',
    kariyer: 'Danışmanlık, psikoloji, insan kaynakları, diplomasi, eğitim, müzik ve ekip çalışması gerektiren her alan.',
    guclu: ['Empati', 'Sabır', 'Diplomasi', 'Sadakat'], zorluk: ['Aşırı hassasiyet', 'Kararsızlık', 'Hayır diyememek'], uyumlu: [4, 6, 8] },
  { no: 3, ad: 'Yaratıcı', slug: '3', anahtar: ['ifade', 'yaratıcılık', 'neşe', 'iletişim'],
    ozet: 'Yaşam yolu sayısı 3 olanlar kendini ifade etmek için doğmuştur. Konuşmak, yazmak, çizmek, sahneye çıkmak; hangi yolla olursa olsun içlerindekini dışarı vurmak isterler. Esprili, sosyal ve iyimserdirler; girdikleri ortamı canlandırırlar.',
    ask: 'Eğlenceli, flörtöz ve romantiktir. Sıkıcı rutinler onu söndürür; birlikte gülebileceği, yeni şeyler deneyebileceği bir partner ister. Derin duygularını konuşmakta bazen zorlanabilir.',
    kariyer: 'Sanat, yazarlık, tasarım, iletişim, reklam, oyunculuk, sosyal medya ve öğretmenlik.',
    guclu: ['Yaratıcılık', 'İletişim', 'Mizah', 'İyimserlik'], zorluk: ['Dağınıklık', 'Yüzeysellik', 'Eleştiriye hassasiyet'], uyumlu: [1, 5, 7] },
  { no: 4, ad: 'Kurucu', slug: '4', anahtar: ['düzen', 'emek', 'istikrar', 'güvenilirlik'],
    ozet: 'Yaşam yolu sayısı 4 olanlar sağlam temeller kurar. Disiplinli, planlı ve çalışkandırlar; sözlerine güvenilir. Kısa yoldan zengin olma hayalleri yerine adım adım, kalıcı şeyler inşa etmeyi tercih ederler.',
    ask: 'Sadık, güvenilir ve ciddi bir partnerdir. Duygularını sözlerden çok davranışlarıyla gösterir. Uzun soluklu, güvenli bir ilişki ister; ani değişimler onu tedirgin eder.',
    kariyer: 'Mühendislik, mimarlık, finans, hukuk, proje yönetimi ve düzen kurmayı gerektiren işler.',
    guclu: ['Disiplin', 'Dürüstlük', 'Sabır', 'Pratiklik'], zorluk: ['Katılık', 'Değişime direnç', 'Fazla çalışmak'], uyumlu: [2, 7, 8] },
  { no: 5, ad: 'Özgür Ruh', slug: '5', anahtar: ['özgürlük', 'macera', 'değişim', 'merak'],
    ozet: 'Yaşam yolu sayısı 5 olanlar özgürlüğün peşindedir. Yeni yerler, yeni insanlar, yeni deneyimler onları besler. Uyum sağlama yetenekleri yüksektir; değişim başkalarını korkuturken onları heyecanlandırır.',
    ask: 'Çekici, maceracı ve tutkuludur. Bağlanmaktan korkmaz, ama kendini kısıtlanmış hissetmekten korkar. Ona alan tanıyan ve maceralarına eşlik eden bir partnerle çok mutlu olur.',
    kariyer: 'Seyahat, gazetecilik, satış, pazarlama, turizm, girişimcilik ve rutinden uzak her iş.',
    guclu: ['Uyum yeteneği', 'Cesaret', 'Merak', 'Enerji'], zorluk: ['Huzursuzluk', 'Bağlılık kaygısı', 'Aşırılıklar'], uyumlu: [1, 3, 7] },
  { no: 6, ad: 'Koruyucu', slug: '6', anahtar: ['sorumluluk', 'sevgi', 'aile', 'şefkat'],
    ozet: 'Yaşam yolu sayısı 6 olanlar koruyucu ve şefkatlidir. Ailesine, arkadaşlarına ve topluluğuna karşı güçlü bir sorumluluk duyar; insanlara yardım etmekten mutluluk duyarlar. Güzelliğe, uyuma ve sıcak bir yuvaya önem verirler.',
    ask: 'Sevgi dolu, fedakâr ve bağlıdır. Aile kurmak ve uzun soluklu bir ilişki onun için çok değerlidir. Partnerini fazla sahiplenmemeye, kendi ihtiyaçlarını unutmamaya dikkat etmelidir.',
    kariyer: 'Sağlık, öğretmenlik, sosyal hizmet, danışmanlık, iç mimarlık, aşçılık ve insanlara bakım veren işler.',
    guclu: ['Şefkat', 'Sorumluluk', 'Sadakat', 'Estetik duygu'], zorluk: ['Aşırı fedakârlık', 'Kontrolcülük', 'Mükemmeliyetçilik'], uyumlu: [1, 2, 9] },
  { no: 7, ad: 'Araştırmacı', slug: '7', anahtar: ['bilgelik', 'analiz', 'içe dönüş', 'sezgi'],
    ozet: 'Yaşam yolu sayısı 7 olanlar derin düşünür ve hakikatin peşine düşer. Meraklı, analitik ve sezgiseldirler; yüzeyde kalan konuşmalar onları sıkar. Yalnız kalmak ve düşünmek için zamana ihtiyaç duyarlar.',
    ask: 'Seçici ve mesafeli görünebilir, ama güvendiği kişiye derinden bağlanır. Entelektüel bağ kurabileceği, kişisel alanına saygı gösteren bir partner ister.',
    kariyer: 'Bilim, araştırma, akademi, yazılım, felsefe, psikoloji, yazarlık ve uzmanlık gerektiren alanlar.',
    guclu: ['Analitik zekâ', 'Sezgi', 'Derinlik', 'Bağımsızlık'], zorluk: ['Mesafelilik', 'Şüphecilik', 'Kendini soyutlamak'], uyumlu: [3, 4, 5] },
  { no: 8, ad: 'Başarı Odaklı', slug: '8', anahtar: ['güç', 'başarı', 'otorite', 'bolluk'],
    ozet: 'Yaşam yolu sayısı 8 olanlar hırslı ve güçlüdür. Hedef koyar, plan yapar ve maddi başarıya ulaşmak için çok çalışırlar. Organizasyon ve yönetim yetenekleri yüksektir; doğal bir otorite taşırlar.',
    ask: 'Koruyucu, cömert ve sadıktır. Güçlü ve kendinden emin partnerlerden etkilenir. İşe verdiği önemi ilişkisine de verdiğinde dengeli ve uzun soluklu bir birlikteliği olur.',
    kariyer: 'İş dünyası, yöneticilik, finans, hukuk, gayrimenkul ve büyük organizasyonlar.',
    guclu: ['Hırs', 'Liderlik', 'Kararlılık', 'Organizasyon'], zorluk: ['İşkoliklik', 'Kontrolcülük', 'Materyalizm'], uyumlu: [2, 4, 6] },
  { no: 9, ad: 'İnsancıl', slug: '9', anahtar: ['merhamet', 'idealizm', 'cömertlik', 'bilgelik'],
    ozet: 'Yaşam yolu sayısı 9 olanlar dünyayı daha iyi bir yer yapmak ister. Merhametli, cömert ve idealisttirler; başkalarının acısını kendi acıları gibi hissederler. Tek basamaklı sayıların sonuncusu olarak hepsinin biraz özelliğini taşırlar.',
    ask: 'Romantik, anlayışlı ve verici bir partnerdir. Büyük, ruhani bir aşk arar. Geçmişteki ilişkileri bırakmak ve kendi ihtiyaçlarını da dile getirmek onun öğrenmesi gereken dersler arasında.',
    kariyer: 'Sanat, sivil toplum, sağlık, eğitim, hukuk, uluslararası çalışmalar ve insanlara dokunan işler.',
    guclu: ['Merhamet', 'Cömertlik', 'Vizyon', 'Hoşgörü'], zorluk: ['Fedakârlıkta aşırıya kaçmak', 'Geçmişe takılmak', 'Hayal kırıklığı'], uyumlu: [3, 6, 9] },
  { no: 11, ad: 'Usta Sayı 11: Sezgisel Rehber', slug: '11', anahtar: ['sezgi', 'ilham', 'aydınlanma', 'hassasiyet'],
    ozet: 'Yaşam yolu sayısı 11, numerolojide üç usta sayıdan biri. 11\'ler güçlü bir sezgiye ve ilham verme yeteneğine sahiptir; çoğu zaman başkalarının göremediğini görürler. 2\'nin duyarlılığını daha yoğun bir şekilde taşırlar; bu yüzden hem çok yetenekli hem de çok hassastırlar.',
    ask: 'Derin, ruhani bir bağ arar. Partnerinin duygularını hemen sezer; bu da onu çok anlayışlı ama kolay yorulan biri yapar. Kendini güvende hissettiği bir ilişkide parlar.',
    kariyer: 'Sanat, danışmanlık, öğretmenlik, terapi, yazarlık, ruhani ve ilham veren işler.',
    guclu: ['Sezgi', 'İlham', 'Yaratıcılık', 'Empati'], zorluk: ['Kaygı', 'Aşırı hassasiyet', 'Kendinden şüphe'], uyumlu: [2, 4, 22] },
  { no: 22, ad: 'Usta Sayı 22: Usta İnşacı', slug: '22', anahtar: ['vizyon', 'inşa', 'güç', 'pratik idealizm'],
    ozet: 'Yaşam yolu sayısı 22, numerolojide en güçlü sayı olarak anılır. 22\'ler büyük hayalleri gerçeğe dönüştürme kapasitesine sahiptir: 11\'in vizyonunu 4\'ün disipliniyle birleştirirler. Hem hayalperest hem pratiktirler.',
    ask: 'Güvenilir, sadık ve destekleyici bir partnerdir. Büyük hedefleri olduğu için ilişkisine zaman ayırmayı unutabilir; ortak bir vizyon paylaştığı biriyle çok güçlü bir ikili olur.',
    kariyer: 'Mimarlık, mühendislik, büyük projeler, sivil toplum, siyaset ve kurum kurmak.',
    guclu: ['Vizyon', 'Disiplin', 'Liderlik', 'Pratik zekâ'], zorluk: ['Aşırı baskı', 'Mükemmeliyetçilik', 'Tükenmişlik'], uyumlu: [4, 6, 11] },
  { no: 33, ad: 'Usta Sayı 33: Usta Öğretmen', slug: '33', anahtar: ['şefkat', 'şifa', 'öğretmek', 'özveri'],
    ozet: 'Yaşam yolu sayısı 33 çok nadir görülen bir usta sayı. 33\'ler 6\'nın şefkatini daha geniş bir ölçekte yaşar: insanlara yol göstermek, onları iyileştirmek ve öğretmek için güçlü bir istek taşırlar. Sevgi ve hizmet hayatlarının merkezindedir.',
    ask: 'Son derece sevgi dolu ve fedakârdır. Partnerini koşulsuz destekler; kendini ihmal etmemesi ve sınır koymayı öğrenmesi gerekir.',
    kariyer: 'Öğretmenlik, sağlık, terapi, sosyal hizmet, sanat ve insanlara rehberlik eden her alan.',
    guclu: ['Şefkat', 'Bilgelik', 'Özveri', 'İlham verme'], zorluk: ['Kendini ihmal etmek', 'Aşırı sorumluluk', 'Mükemmeliyetçilik'], uyumlu: [6, 9, 22] },
]

export const sayiBul = (slug: string) => SAYILAR.find(s => s.slug === slug) ?? null

const USTA = new Set([11, 22, 33])
const rakamToplami = (n: number) => String(n).split('').reduce((t, c) => t + Number(c), 0)
function indirge(n: number) {
  const adim = [n]
  while (n > 9 && !USTA.has(n)) { n = rakamToplami(n); adim.push(n) }
  return { n, adim }
}

/** ISO tarih (yyyy-mm-dd). Gün, ay, yıl ayrı indirgenir, sonra toplam indirgenir. */
export function yasamYoluHesapla(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const g = indirge(d), a = indirge(m), yl = indirge(rakamToplami(y))
  const toplam = g.n + a.n + yl.n
  const s = indirge(toplam)
  return { gun: g.n, ay: a.n, yil: yl.n, yilToplam: rakamToplami(y), toplam, adimlar: s.adim, sayi: SAYILAR.find(x => x.no === s.n)! }
}
