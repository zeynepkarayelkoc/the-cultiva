/*
  Burç uyumu verisi ve metin üretimi.

  Sayfalar: /burc-uyumu (hesaplayıcı), /burc-uyumu/<a>-<b> (78 çift), /burc-uyumu/<burç> (12 burç).
  Keyword Planner (Türkiye, Aralık 2026): "burç uyumu" ve "burç uyumu hesaplama" 1K-10K,
  "koç akrep uyumu", "aslan kova uyumu" gibi her çift 100-1K.

  Puanlar ve yorumlar Batı astrolojisinin geleneksel ilkelerine dayanıyor: burçlar arasındaki
  açı (aynı element = üçgen, uyumlu element = altmışlık, kare, karşıt), element ve nitelik.
  Eğlence amaçlı; bilimsel bir iddia yok, sayfalarda da bu yazıyor.
  Her çift metni parçalardan kuruluyor (açı + element ikilisi + nitelik ikilisi + iki burcun
  aşktaki hâli), böylece 78 sayfanın hepsi farklı.
*/

export type Element = 'ateş' | 'toprak' | 'hava' | 'su'
export type Nitelik = 'öncü' | 'sabit' | 'değişken'

export type Burc = {
  slug: string; ad: string; tarih: string; element: Element; nitelik: Nitelik; gezegen: string; simge: string
  ozet: string       // kısa karakter
  askta: string      // aşkta nasıl
  zaaf: string       // ilişkide zorlandığı şey
}

export const BURCLAR: Burc[] = [
  { slug: 'koc', ad: 'Koç', tarih: '21 Mart - 19 Nisan', element: 'ateş', nitelik: 'öncü', gezegen: 'Mars', simge: '♈',
    ozet: 'cesur, aceleci ve rekabetçi', askta: 'Koç aşkta ilk adımı atan taraftır; heyecanı, açık sözlülüğü ve tutkusuyla ilişkiye enerji katar.', zaaf: 'sabırsızlık ve öfkesinin bir anda parlaması' },
  { slug: 'boga', ad: 'Boğa', tarih: '20 Nisan - 20 Mayıs', element: 'toprak', nitelik: 'sabit', gezegen: 'Venüs', simge: '♉',
    ozet: 'sadık, sabırlı ve keyfine düşkün', askta: 'Boğa aşkta yavaş ama sağlam ilerler; güven duyduğunda son derece sadık, şefkatli ve cömert bir partnerdir.', zaaf: 'inatçılık ve değişime direnmesi' },
  { slug: 'ikizler', ad: 'İkizler', tarih: '21 Mayıs - 20 Haziran', element: 'hava', nitelik: 'değişken', gezegen: 'Merkür', simge: '♊',
    ozet: 'meraklı, konuşkan ve esprili', askta: 'İkizler aşkta önce zihinsel bir bağ arar; iyi bir sohbet, mizah ve sürpriz onu ilişkide tutan şeylerdir.', zaaf: 'kararsızlık ve çabuk sıkılması' },
  { slug: 'yengec', ad: 'Yengeç', tarih: '21 Haziran - 22 Temmuz', element: 'su', nitelik: 'öncü', gezegen: 'Ay', simge: '♋',
    ozet: 'duygusal, koruyucu ve aile odaklı', askta: 'Yengeç aşkta yuva kurar; sevdiğini korur, kollar ve ilişkiye derin bir duygusal güven getirir.', zaaf: 'alınganlık ve kabuğuna çekilmesi' },
  { slug: 'aslan', ad: 'Aslan', tarih: '23 Temmuz - 22 Ağustos', element: 'ateş', nitelik: 'sabit', gezegen: 'Güneş', simge: '♌',
    ozet: 'cömert, gururlu ve karizmatik', askta: 'Aslan aşkta cömert ve romantiktir; sevdiğini el üstünde tutar, karşılığında da takdir ve sadakat bekler.', zaaf: 'gururu ve ilgi görme ihtiyacı' },
  { slug: 'basak', ad: 'Başak', tarih: '23 Ağustos - 22 Eylül', element: 'toprak', nitelik: 'değişken', gezegen: 'Merkür', simge: '♍',
    ozet: 'titiz, çalışkan ve yardımsever', askta: 'Başak aşkını küçük ama düşünülmüş davranışlarla gösterir; ilgisi pratik, bağlılığı sessiz ama gerçektir.', zaaf: 'eleştirelliği ve her şeyi fazla düşünmesi' },
  { slug: 'terazi', ad: 'Terazi', tarih: '23 Eylül - 22 Ekim', element: 'hava', nitelik: 'öncü', gezegen: 'Venüs', simge: '♎',
    ozet: 'zarif, diplomatik ve uyum arayan', askta: 'Terazi aşkta denge ve incelik arar; romantik jestleri, nezaketi ve adalet duygusuyla ilişkiyi güzelleştirir.', zaaf: 'kararsızlığı ve çatışmadan kaçması' },
  { slug: 'akrep', ad: 'Akrep', tarih: '23 Ekim - 21 Kasım', element: 'su', nitelik: 'sabit', gezegen: 'Plüton ve Mars', simge: '♏',
    ozet: 'tutkulu, gizemli ve kararlı', askta: 'Akrep aşkta yarım yamalak sevmez; derin, yoğun ve sadık bir bağ kurar, karşısındakinden de aynı içtenliği bekler.', zaaf: 'kıskançlığı ve kolay affetmemesi' },
  { slug: 'yay', ad: 'Yay', tarih: '22 Kasım - 21 Aralık', element: 'ateş', nitelik: 'değişken', gezegen: 'Jüpiter', simge: '♐',
    ozet: 'özgür ruhlu, iyimser ve maceracı', askta: 'Yay aşkta yol arkadaşı arar; neşesi, dürüstlüğü ve keşfetme isteğiyle ilişkiyi hep hareketli tutar.', zaaf: 'özgürlüğüne düşkünlüğü ve bağlanmaktan çekinmesi' },
  { slug: 'oglak', ad: 'Oğlak', tarih: '22 Aralık - 19 Ocak', element: 'toprak', nitelik: 'öncü', gezegen: 'Satürn', simge: '♑',
    ozet: 'disiplinli, hırslı ve sorumluluk sahibi', askta: 'Oğlak aşkta temkinlidir ama bir kez bağlandı mı uzun vadeli düşünür; güvenilir, istikrarlı ve koruyucudur.', zaaf: 'duygularını göstermekte zorlanması ve işe fazla gömülmesi' },
  { slug: 'kova', ad: 'Kova', tarih: '20 Ocak - 18 Şubat', element: 'hava', nitelik: 'sabit', gezegen: 'Uranüs ve Satürn', simge: '♒',
    ozet: 'özgün, bağımsız ve yenilikçi', askta: 'Kova aşkta önce dost olur; özgürlüğüne saygı duyan, onunla fikir paylaşabilen birine sadık kalır.', zaaf: 'mesafeli görünmesi ve duygusal konulardan kaçması' },
  { slug: 'balik', ad: 'Balık', tarih: '19 Şubat - 20 Mart', element: 'su', nitelik: 'değişken', gezegen: 'Neptün ve Jüpiter', simge: '♓',
    ozet: 'hassas, hayalperest ve şefkatli', askta: 'Balık aşkta romantik ve fedakârdır; sezgileriyle partnerini anlar, ilişkiye şiirsel bir derinlik katar.', zaaf: 'gerçeklerden kaçması ve sınır koymakta zorlanması' },
]

export const burcBul = (slug: string) => BURCLAR.find(b => b.slug === slug) ?? null
const sira = (b: Burc) => BURCLAR.indexOf(b)

/** Çiftin kalıcı adresi: zodyak sırasında önce gelen burç başta (koc-akrep, akrep-koc değil). */
export function ciftSlug(a: Burc, b: Burc) {
  return sira(a) <= sira(b) ? `${a.slug}-${b.slug}` : `${b.slug}-${a.slug}`
}

export function ciftCoz(s: string): [Burc, Burc] | null {
  const p = s.split('-')
  if (p.length !== 2) return null
  const a = burcBul(p[0]), b = burcBul(p[1])
  return a && b ? [a, b] : null
}

export const TUM_CIFTLER: [Burc, Burc][] = BURCLAR.flatMap((a, i) => BURCLAR.slice(i).map(b => [a, b] as [Burc, Burc]))

/* ---------- Açı ---------- */
export type Aci = 'ayni' | 'komsu' | 'altmislik' | 'kare' | 'ucgen' | 'yuzellilik' | 'karsit'
export function aci(a: Burc, b: Burc): Aci {
  const d = Math.abs(sira(a) - sira(b)); const m = Math.min(d, 12 - d)
  return (['ayni', 'komsu', 'altmislik', 'kare', 'ucgen', 'yuzellilik', 'karsit'] as const)[m]
}
const ACI_PUAN: Record<Aci, number> = { ayni: 76, komsu: 58, altmislik: 84, kare: 48, ucgen: 91, yuzellilik: 52, karsit: 72 }
const ACI_METIN: Record<Aci, (a: Burc, b: Burc) => string> = {
  ayni: (a) => `İki ${a.ad} bir araya geldiğinde karşınızda adeta bir ayna durur. Aynı şeylerden hoşlanır, aynı şeylere kızarsınız; bu ilk başta müthiş bir anlaşılma hissi verir. Zorluk da buradan çıkar: ikinizin de güçlü yanları kadar zaafları da aynıdır ve kimse diğerini dengelemez.`,
  komsu: (a, b) => `${a.ad} ve ${b.ad} zodyakta yan yana duran iki burç. Birbirlerinin hemen yanında oldukları hâlde dünyaya çok farklı yerlerden bakarlar; biri ötekinin henüz öğrenmediği bir şeyi bilir. Bu yüzden bu ilişki çoğu zaman "birbirinden öğrenmek" üzerine kuruludur.`,
  altmislik: (a, b) => `${a.ad} ve ${b.ad} arasında astrolojide "altmışlık" denen uyumlu bir açı var. Elementleri birbirini besler: biri fikir ya da kıvılcım getirir, öteki onu büyütür. Kolay anlaşan, birlikte vakit geçirmekten keyif alan bir ikilidir.`,
  kare: (a, b) => `${a.ad} ve ${b.ad} arasında "kare" açısı var; astrolojide en çok sürtüşme yaratan açılardan biri. İkiniz de güçlü karakterlersiniz ama ihtiyaçlarınız farklı yönlere çeker. Bu ilişki kolay değildir; yine de çaba gösterildiğinde en çok büyüten ilişkilerden biri olabilir.`,
  ucgen: (a, b) => `${a.ad} ve ${b.ad} aynı elementten, ${a.element} grubundan iki burç; astrolojide buna "üçgen" denir ve en uyumlu açı sayılır. Birbirinizi açıklamaya gerek kalmadan anlarsınız, ritminiz benzerdir. Tek risk, her şey bu kadar kolay olunca ilişkinin rehavete kapılması.`,
  yuzellilik: (a, b) => `${a.ad} ve ${b.ad} arasında astrolojide "yüz ellilik" (quincunx) denen tuhaf bir açı var: ne tam uyumlu ne tam zıt. Ortak noktanız azdır ama bu bir merak ve çekim yaratabilir. Bu ilişki, ikinizin de alışkanlıklarından biraz taviz vermesini ister.`,
  karsit: (a, b) => `${a.ad} ve ${b.ad} zodyakta karşı karşıya duran iki burç. Karşıtlar birbirini çeker: biri ötekinde kendi eksik yanını görür. Bu yüzden aralarında güçlü bir çekim olur; denge kurulabilirse birbirini en iyi tamamlayan ikililerden biridir, kurulamazsa çekişme bitmez.`,
}

/* ---------- Element ikilileri ---------- */
const ELEMENT_METIN: Record<string, string> = {
  'ateş-ateş': 'İki ateş burcu bir araya gelince ortam hiç sönmez: tutku, heyecan ve macera bol. Ama iki taraf da liderliği sever; kim haklı tartışması kolayca alevlenebilir.',
  'ateş-hava': 'Hava ateşi besler: hava burcunun fikirleri ve neşesi, ateş burcunun cesaretiyle birleşince ikili hareketli, sosyal ve eğlenceli bir hayat kurar.',
  'ateş-toprak': 'Ateş hızlı, toprak yavaş ilerler. Ateş burcu heyecan getirir, toprak burcu ayakları yere basan bir düzen. Bu fark ya birbirini tamamlar ya da sürekli sabır sınar.',
  'ateş-su': 'Ateş ile su arasında güçlü bir çekim ama zor bir denge vardır: ateş burcunun dolaysız tavrı su burcunun hassasiyetini incitebilir, su burcunun duygusallığı da ateşi yavaşlatabilir.',
  'toprak-toprak': 'İki toprak burcu güven, istikrar ve ortak hedefler üzerine sağlam bir ilişki kurar. Birlikte bir ev, bir düzen, bir gelecek planlamakta zorlanmazlar; tek eksik bazen biraz heyecan olabilir.',
  'toprak-su': 'Su toprağı besler, toprak suya biçim verir. Su burcunun duygusal derinliği ile toprak burcunun güvenilirliği birleşince sıcak, koruyucu ve uzun soluklu bir bağ çıkar.',
  'toprak-hava': 'Toprak somut, hava soyut düşünür. Hava burcu fikirler ve değişim ister, toprak burcu güvence. Birbirlerinin dilini öğrendiklerinde ilginç bir ortaklık kurarlar.',
  'hava-hava': 'İki hava burcu arasında sohbet hiç bitmez. Fikir paylaşımı, sosyallik ve özgürlük bu ilişkinin yakıtıdır; duygusal derinlik ise bazen arka planda kalır.',
  'hava-su': 'Hava mantıkla, su duygularla düşünür. Hava burcu su burcunu fazla duygusal, su burcu hava burcunu fazla mesafeli bulabilir; ama birbirlerine eksik yanlarını öğretebilirler.',
  'su-su': 'İki su burcu birbirini kelimelere gerek kalmadan anlar. Sezgisel, şefkatli ve derin bir bağ kurarlar; aynı zamanda duygusal dalgalanmaları da birlikte yaşarlar.',
}
function elementMetni(a: Burc, b: Burc) {
  const sirala = ['ateş', 'toprak', 'hava', 'su']
  const [x, y] = [a.element, b.element].sort((p, q) => sirala.indexOf(p) - sirala.indexOf(q))
  const anahtar = `${x}-${y}`
  return ELEMENT_METIN[anahtar] ?? ELEMENT_METIN[`${y}-${x}`]
}

/* ---------- Nitelik ikilileri ---------- */
function nitelikMetni(a: Burc, b: Burc) {
  const k = [a.nitelik, b.nitelik].sort().join('-')
  const M: Record<string, string> = {
    'öncü-öncü': 'İkiniz de öncü burçsunuz: başlatmayı, karar vermeyi ve yönü belirlemeyi seversiniz. Aynı anda iki kaptan olunca kimin dümende olacağını konuşmak gerekir.',
    'sabit-öncü': 'Öncü burç başlatır, sabit burç sürdürür. Biri yeni fikirlerle gelir, öteki onları kalıcı hâle getirir; iş bölümü doğru kurulursa güçlü bir ekip olursunuz.',
    'değişken-öncü': 'Öncü burç yönü belirler, değişken burç uyum sağlar. Bu esneklik ilişkiyi rahatlatır; yalnız değişken taraf zamanla kendi isteklerini geri plana atmamalı.',
    'sabit-sabit': 'İkiniz de sabit burçsunuz: sadık, kararlı ve inatçısınız. Bir kez bağlandınız mı kolay kopmazsınız, ama bir konuda anlaşamadığınızda iki taraf da geri adım atmaz.',
    'değişken-sabit': 'Sabit burç istikrar, değişken burç esneklik getirir. Sabit taraf ilişkiye bir zemin kurar, değişken taraf o zemine hareket katar.',
    'değişken-değişken': 'İkiniz de değişken burçsunuz: uyumlu, esnek ve yeniliklere açıksınız. Hayat birlikte akıp gider; yalnız ikinizden biri de "artık karar verelim" demeyi üstlenmeli.',
  }
  return M[k]
}

/* ---------- Puanlar ---------- */
export type UyumPuani = { genel: number; ask: number; arkadaslik: number; iletisim: number; guven: number }
const sinirla = (n: number) => Math.max(30, Math.min(98, Math.round(n)))

export function uyumPuani(a: Burc, b: Burc): UyumPuani {
  const t = aci(a, b); const g = ACI_PUAN[t]
  const hava = a.element === 'hava' || b.element === 'hava'
  const toprak = a.element === 'toprak' || b.element === 'toprak'
  const su = a.element === 'su' || b.element === 'su'
  const sabit = a.nitelik === 'sabit' || b.nitelik === 'sabit'
  const ikiDegisken = a.nitelik === 'değişken' && b.nitelik === 'değişken'
  const p = {
    ask: sinirla(g + (t === 'karsit' ? 12 : 0) + (a.element === b.element ? 3 : 0) + (su ? 3 : 0) - (t === 'komsu' ? 4 : 0)),
    arkadaslik: sinirla(g + (hava ? 7 : 0) + (t === 'ayni' ? 6 : 0) - (t === 'karsit' ? 6 : 0)),
    iletisim: sinirla(g + (hava ? 8 : 0) - (a.element === 'su' && b.element === 'su' ? 2 : 0) - (t === 'kare' ? 4 : 0)),
    guven: sinirla(g + (toprak ? 6 : 0) + (sabit ? 4 : 0) - (ikiDegisken ? 6 : 0)),
  }
  // Genel puan: açının ağırlığı iki kat, alt puanların ortalamasıyla karışık (yalnızca açı olsa 7 farklı puan çıkardı)
  return { genel: sinirla((g * 2 + p.ask + p.arkadaslik + p.iletisim + p.guven) / 6), ...p }
}

export function uyumEtiketi(p: number) {
  if (p >= 88) return 'Çok uyumlu'
  if (p >= 75) return 'Uyumlu'
  if (p >= 60) return 'Dengeli, emek ister'
  return 'Zorlu ama öğretici'
}

/* ---------- Çift metni ---------- */
export function ciftMetni(a: Burc, b: Burc) {
  const t = aci(a, b)
  const ayni = a.slug === b.slug
  const guclu: string[] = []
  const zor: string[] = []
  if (a.element === b.element) guclu.push('Aynı elementten oldukları için birbirlerinin ritmini doğal olarak anlarlar.')
  if (t === 'altmislik' || t === 'ucgen') guclu.push('Kolay anlaşırlar; küçük anlaşmazlıklar büyümeden çözülür.')
  if (t === 'karsit') guclu.push('Birbirlerinin eksik yanlarını tamamlar, aralarında güçlü bir çekim olur.')
  if (a.element === 'hava' || b.element === 'hava') guclu.push('Konuşarak anlaşırlar; sohbet bu ilişkinin en güçlü yanıdır.')
  if (a.element === 'toprak' || b.element === 'toprak') guclu.push('Ortak hedefler ve somut planlar ilişkiye güven verir.')
  if (a.element === 'su' || b.element === 'su') guclu.push('Duygusal derinlik ve sezgi ilişkiye sıcaklık katar.')
  if (a.element === 'ateş' || b.element === 'ateş') guclu.push('Tutku ve heyecan eksik olmaz; ilişki monotonlaşmaz.')
  if (t === 'kare') zor.push('İhtiyaçları farklı yönlere çeker; küçük konular kolayca güç savaşına dönebilir.')
  if (t === 'yuzellilik') zor.push('Ortak noktaları az olduğu için birbirlerini anlamak zaman ister.')
  if (t === 'karsit') zor.push('Zıt yanları çekim yarattığı kadar çatışma da yaratabilir.')
  if (ayni || t === 'ucgen') zor.push('Benzer oldukları için zaaflarını da paylaşırlar; biri ötekini dengelemez.')
  if (a.nitelik === 'sabit' && b.nitelik === 'sabit') zor.push('İki taraf da inatçıdır; geri adım atmak zor gelir.')
  if (a.nitelik === 'öncü' && b.nitelik === 'öncü') zor.push('İkisi de liderliği sever; kararları kimin vereceği netleşmeli.')
  zor.push(ayni ? `İki ${a.ad} için ortak risk: ${a.zaaf}.` : `${a.ad} tarafında ${a.zaaf}; ${b.ad} tarafında ${b.zaaf} ilişkiyi zorlayabilir.`)

  const tavsiye: Record<Aci, string> = {
    ayni: 'Birbirinize ayna tutmak yerine farklı ilgi alanları da edinin; ilişkiye dışarıdan yeni bir şey getirmek ikinizi de canlandırır.',
    komsu: 'Farklılıklarınızı eleştiri değil, öğrenme fırsatı olarak görün. Birinizin kolay yaptığı şey diğerinin gelişim alanıdır.',
    altmislik: 'Uyumunuz doğal; onu korumak için ortak planlar ve küçük rutinler kurun. Birlikte yeni şeyler denemek bağı güçlendirir.',
    kare: 'Tartışmayı kazanmaya değil, anlaşmaya odaklanın. Kimin haklı olduğundan çok, ikinizin de neye ihtiyaç duyduğunu konuşun.',
    ucgen: 'Her şey kolay aktığında ilişkiyi hafife almamaya dikkat edin; birbirinizi şaşırtmaya devam edin.',
    yuzellilik: 'Birbirinizin dünyasına merakla yaklaşın ve küçük tavizler verin; ortak bir hobi ya da rutin aradaki boşluğu doldurur.',
    karsit: 'Dengeyi bulmak için sırayla birbirinizin alanına geçin: bazen onun dünyasında, bazen sizinkinde vakit geçirin.',
  }

  return {
    giris: ACI_METIN[t](a, b),
    element: elementMetni(a, b),
    nitelik: nitelikMetni(a, b),
    askta: ayni ? [a.askta] : [a.askta, b.askta],
    guclu: guclu.slice(0, 4),
    zor: zor.slice(0, 4),
    tavsiye: tavsiye[t],
  }
}

/** Bir burcun diğer 12 burçla uyumu, yüksekten düşüğe. */
export function burcSiralamasi(a: Burc) {
  return BURCLAR.map(b => ({ b, p: uyumPuani(a, b) })).sort((x, y) => y.p.genel - x.p.genel || y.p.ask - x.p.ask)
}
