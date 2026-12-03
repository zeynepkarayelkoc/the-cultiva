/*
  Günün Tablosu: her gün herkese aynı tablo. Görsel önce çok yakından gösterilir,
  her yanlış tahminde uzaklaşır; 6 hakkın var.

  Görseller Wikimedia Commons'tan, kamu malı eserler (960px küçük boyut; hepsi
  tarayıcıda yüklenerek kontrol edildi, Aralık 2026). Yeni tablo eklerken
  "yol" = Commons dosya yolunun md5 klasörleriyle birlikte hâli (ör. "e/ec/Dosya.jpg").
  Sıra karıştırılmış değil; gün numarası listedeki sırayı izler, liste bitince başa döner.
  Listeye EKLEME yapılabilir ama ortadan SİLME/YER DEĞİŞTİRME yapma: geçmiş günlerin
  tablosu değişir ve paylaşılan sonuçlar tutarsızlaşır.
*/

export type Tablo = {
  id: string
  tr: string          // Türkçe adı
  en: string          // İngilizce adı (tahminde de kabul edilir)
  sanatci: string
  yil: string
  muze: string
  yol: string         // Commons dosya yolu
  yazi: string | null // sitedeki ilgili yazının slug'ı
}

export const TABLOLAR: Tablo[] = [
 {
  "id": "mona-lisa",
  "tr": "Mona Lisa",
  "en": "Mona Lisa",
  "sanatci": "Leonardo da Vinci",
  "yil": "1503-1519",
  "muze": "Louvre, Paris",
  "yol": "e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
  "yazi": "mona-lisa-tablosu"
 },
 {
  "id": "yildizli-gece",
  "tr": "Yıldızlı Gece",
  "en": "The Starry Night",
  "sanatci": "Vincent van Gogh",
  "yil": "1889",
  "muze": "MoMA, New York",
  "yol": "e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
  "yazi": "yildizli-gece-tablosu"
 },
 {
  "id": "son-aksam-yemegi",
  "tr": "Son Akşam Yemeği",
  "en": "The Last Supper",
  "sanatci": "Leonardo da Vinci",
  "yil": "1495-1498",
  "muze": "Santa Maria delle Grazie, Milano",
  "yol": "4/48/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg",
  "yazi": "son-aksam-yemegi"
 },
 {
  "id": "ciglik",
  "tr": "Çığlık",
  "en": "The Scream",
  "sanatci": "Edvard Munch",
  "yil": "1893",
  "muze": "Norveç Ulusal Müzesi, Oslo",
  "yol": "c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg",
  "yazi": "ciglik-tablosunun-anlami"
 },
 {
  "id": "opucuk",
  "tr": "Öpücük",
  "en": "The Kiss",
  "sanatci": "Gustav Klimt",
  "yil": "1907-1908",
  "muze": "Belvedere, Viyana",
  "yol": "4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg",
  "yazi": "opucuk-tablosunun-anlami-klimt"
 },
 {
  "id": "inci-kupeli-kiz",
  "tr": "İnci Küpeli Kız",
  "en": "Girl with a Pearl Earring",
  "sanatci": "Johannes Vermeer",
  "yil": "yaklaşık 1665",
  "muze": "Mauritshuis, Lahey",
  "yol": "0/0f/1665_Girl_with_a_Pearl_Earring.jpg",
  "yazi": "inci-kupeli-kiz-tablosu"
 },
 {
  "id": "venusun-dogusu",
  "tr": "Venüs'ün Doğuşu",
  "en": "The Birth of Venus",
  "sanatci": "Sandro Botticelli",
  "yil": "yaklaşık 1485",
  "muze": "Uffizi, Floransa",
  "yol": "0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
  "yazi": "venusun-dogusu-tablosu"
 },
 {
  "id": "buyuk-dalga",
  "tr": "Kanagawa Açıklarında Büyük Dalga",
  "en": "The Great Wave off Kanagawa",
  "sanatci": "Katsushika Hokusai",
  "yil": "yaklaşık 1831",
  "muze": "Çok sayıda baskı (Met, British Museum…)",
  "yol": "0/0a/The_Great_Wave_off_Kanagawa.jpg",
  "yazi": null
 },
 {
  "id": "ademin-yaratilisi",
  "tr": "Âdem'in Yaratılışı",
  "en": "The Creation of Adam",
  "sanatci": "Michelangelo",
  "yil": "yaklaşık 1511",
  "muze": "Sistina Şapeli, Vatikan",
  "yol": "5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg",
  "yazi": null
 },
 {
  "id": "ilkbahar",
  "tr": "İlkbahar (Primavera)",
  "en": "Primavera",
  "sanatci": "Sandro Botticelli",
  "yil": "1480'ler",
  "muze": "Uffizi, Floransa",
  "yol": "2/25/Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project.jpg",
  "yazi": "ilkbahar-alegorisi"
 },
 {
  "id": "rhone",
  "tr": "Rhône Üzerinde Yıldızlı Gece",
  "en": "Starry Night Over the Rhône",
  "sanatci": "Vincent van Gogh",
  "yil": "1888",
  "muze": "Musée d'Orsay, Paris",
  "yol": "9/94/Starry_Night_Over_the_Rhone.jpg",
  "yazi": null
 },
 {
  "id": "sutcu-kiz",
  "tr": "Sütçü Kız",
  "en": "The Milkmaid",
  "sanatci": "Johannes Vermeer",
  "yil": "yaklaşık 1658",
  "muze": "Rijksmuseum, Amsterdam",
  "yol": "2/20/Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg",
  "yazi": null
 },
 {
  "id": "gece-devriyesi",
  "tr": "Gece Devriyesi",
  "en": "The Night Watch",
  "sanatci": "Rembrandt",
  "yil": "1642",
  "muze": "Rijksmuseum, Amsterdam",
  "yol": "5/5a/The_Night_Watch_-_HD.jpg",
  "yazi": null
 },
 {
  "id": "nedimeler",
  "tr": "Nedimeler (Las Meninas)",
  "en": "Las Meninas",
  "sanatci": "Diego Velázquez",
  "yil": "1656",
  "muze": "Prado, Madrid",
  "yol": "3/31/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg",
  "yazi": null
 },
 {
  "id": "ozgurluk",
  "tr": "Halka Yol Gösteren Özgürlük",
  "en": "Liberty Leading the People",
  "sanatci": "Eugène Delacroix",
  "yil": "1830",
  "muze": "Louvre, Paris",
  "yol": "5/5d/Eug%C3%A8ne_Delacroix_-_Le_28_Juillet._La_Libert%C3%A9_guidant_le_peuple.jpg",
  "yazi": "halkin-rehberi-ozgurluktur-eugene-delacroix"
 },
 {
  "id": "kaplumbaga",
  "tr": "Kaplumbağa Terbiyecisi",
  "en": "The Tortoise Trainer",
  "sanatci": "Osman Hamdi Bey",
  "yil": "1906",
  "muze": "Pera Müzesi, İstanbul",
  "yol": "4/4a/Osman_Hamdi_Bey_-_The_Tortoise_Trainer_-_Google_Art_Project.jpg",
  "yazi": "bir-zarafet-ki-osman-hamdi-bey"
 },
 {
  "id": "aycicekleri",
  "tr": "Ayçiçekleri",
  "en": "Sunflowers",
  "sanatci": "Vincent van Gogh",
  "yil": "1888",
  "muze": "National Gallery, Londra",
  "yol": "4/46/Vincent_Willem_van_Gogh_127.jpg",
  "yazi": null
 },
 {
  "id": "amerikan-gotigi",
  "tr": "Amerikan Gotiği",
  "en": "American Gothic",
  "sanatci": "Grant Wood",
  "yil": "1930",
  "muze": "Art Institute of Chicago",
  "yol": "c/cc/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg",
  "yazi": "amerikan-gotigi-grant-wood"
 },
 {
  "id": "saturn",
  "tr": "Oğlunu Yiyen Satürn",
  "en": "Saturn Devouring His Son",
  "sanatci": "Francisco Goya",
  "yil": "1819-1823",
  "muze": "Prado, Madrid",
  "yol": "8/82/Francisco_de_Goya%2C_Saturno_devorando_a_su_hijo_%281819-1823%29.jpg",
  "yazi": "mitolojinin-tablosu-cocuklarini-yiyen-saturn"
 },
 {
  "id": "uc-mayis",
  "tr": "3 Mayıs 1808",
  "en": "The Third of May 1808",
  "sanatci": "Francisco Goya",
  "yil": "1814",
  "muze": "Prado, Madrid",
  "yol": "f/fd/El_Tres_de_Mayo%2C_by_Francisco_de_Goya%2C_from_Prado_thin_black_margin.jpg",
  "yazi": null
 },
 {
  "id": "medusanin-sali",
  "tr": "Medusa'nın Salı",
  "en": "The Raft of the Medusa",
  "sanatci": "Théodore Géricault",
  "yil": "1818-1819",
  "muze": "Louvre, Paris",
  "yol": "1/15/JEAN_LOUIS_TH%C3%89ODORE_G%C3%89RICAULT_-_La_Balsa_de_la_Medusa_%28Museo_del_Louvre%2C_1818-19%29.jpg",
  "yazi": null
 },
 {
  "id": "izlenim",
  "tr": "İzlenim, Gün Doğumu",
  "en": "Impression, Sunrise",
  "sanatci": "Claude Monet",
  "yil": "1872",
  "muze": "Musée Marmottan Monet, Paris",
  "yol": "5/59/Monet_-_Impression%2C_Sunrise.jpg",
  "yazi": "izlenimcilik-empresyonizm-akimi"
 },
 {
  "id": "cimende-kahvalti",
  "tr": "Çimenlerde Öğle Yemeği",
  "en": "Luncheon on the Grass",
  "sanatci": "Édouard Manet",
  "yil": "1863",
  "muze": "Musée d'Orsay, Paris",
  "yol": "9/90/Edouard_Manet_-_Luncheon_on_the_Grass_-_Google_Art_Project.jpg",
  "yazi": null
 },
 {
  "id": "olympia",
  "tr": "Olympia",
  "en": "Olympia",
  "sanatci": "Édouard Manet",
  "yil": "1863",
  "muze": "Musée d'Orsay, Paris",
  "yol": "5/5c/Edouard_Manet_-_Olympia_-_Google_Art_Project_3.jpg",
  "yazi": null
 },
 {
  "id": "grande-jatte",
  "tr": "La Grande Jatte Adasında Bir Pazar Öğleden Sonrası",
  "en": "A Sunday Afternoon on the Island of La Grande Jatte",
  "sanatci": "Georges Seurat",
  "yil": "1884-1886",
  "muze": "Art Institute of Chicago",
  "yol": "7/7d/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg",
  "yazi": null
 },
 {
  "id": "sisler-denizi",
  "tr": "Sisler Denizi Üzerindeki Gezgin",
  "en": "Wanderer above the Sea of Fog",
  "sanatci": "Caspar David Friedrich",
  "yil": "yaklaşık 1818",
  "muze": "Hamburger Kunsthalle",
  "yol": "b/b9/Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg",
  "yazi": null
 },
 {
  "id": "ophelia",
  "tr": "Ophelia",
  "en": "Ophelia",
  "sanatci": "John Everett Millais",
  "yil": "1851-1852",
  "muze": "Tate Britain, Londra",
  "yol": "9/94/John_Everett_Millais_-_Ophelia_-_Google_Art_Project.jpg",
  "yazi": null
 },
 {
  "id": "shalott",
  "tr": "Shalott Leydisi",
  "en": "The Lady of Shalott",
  "sanatci": "John William Waterhouse",
  "yil": "1888",
  "muze": "Tate Britain, Londra",
  "yol": "f/fd/John_William_Waterhouse_-_The_Lady_of_Shalott_-_Google_Art_Project_edit.jpg",
  "yazi": "kral-arthur-efsanesinin-icinde-az-bilinen-bir-dram-shalott-leydisi"
 },
 {
  "id": "arnolfini",
  "tr": "Arnolfini Portresi",
  "en": "The Arnolfini Portrait",
  "sanatci": "Jan van Eyck",
  "yil": "1434",
  "muze": "National Gallery, Londra",
  "yol": "3/33/Van_Eyck_-_Arnolfini_Portrait.jpg",
  "yazi": null
 },
 {
  "id": "elciler",
  "tr": "Elçiler",
  "en": "The Ambassadors",
  "sanatci": "Hans Holbein",
  "yil": "1533",
  "muze": "National Gallery, Londra",
  "yol": "8/88/Hans_Holbein_the_Younger_-_The_Ambassadors_-_Google_Art_Project.jpg",
  "yazi": null
 },
 {
  "id": "atina-okulu",
  "tr": "Atina Okulu",
  "en": "The School of Athens",
  "sanatci": "Raffaello",
  "yil": "1509-1511",
  "muze": "Vatikan Müzeleri",
  "yol": "3/31/La_scuola_di_Atene.jpg",
  "yazi": null
 },
 {
  "id": "zevkler-bahcesi",
  "tr": "Dünyevi Zevkler Bahçesi",
  "en": "The Garden of Earthly Delights",
  "sanatci": "Hieronymus Bosch",
  "yil": "yaklaşık 1500",
  "muze": "Prado, Madrid",
  "yol": "9/96/The_Garden_of_earthly_delights.jpg",
  "yazi": null
 },
 {
  "id": "karda-avcilar",
  "tr": "Karda Avcılar",
  "en": "Hunters in the Snow",
  "sanatci": "Pieter Bruegel",
  "yil": "1565",
  "muze": "Kunsthistorisches Museum, Viyana",
  "yol": "d/d8/Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_Google_Art_Project.jpg",
  "yazi": null
 },
 {
  "id": "babil-kulesi",
  "tr": "Babil Kulesi",
  "en": "The Tower of Babel",
  "sanatci": "Pieter Bruegel",
  "yil": "1563",
  "muze": "Kunsthistorisches Museum, Viyana",
  "yol": "f/fc/Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_%28Vienna%29_-_Google_Art_Project_-_edited.jpg",
  "yazi": null
 },
 {
  "id": "salincak",
  "tr": "Salıncak",
  "en": "The Swing",
  "sanatci": "Jean-Honoré Fragonard",
  "yil": "1767",
  "muze": "Wallace Collection, Londra",
  "yol": "e/eb/Fragonard%2C_The_Swing.jpg",
  "yazi": null
 },
 {
  "id": "maratin-olumu",
  "tr": "Marat'nın Ölümü",
  "en": "The Death of Marat",
  "sanatci": "Jacques-Louis David",
  "yil": "1793",
  "muze": "Belçika Kraliyet Güzel Sanatlar Müzesi, Brüksel",
  "yol": "a/aa/Death_of_Marat_by_David.jpg",
  "yazi": null
 },
 {
  "id": "sokratesin-olumu",
  "tr": "Sokrates'in Ölümü",
  "en": "The Death of Socrates",
  "sanatci": "Jacques-Louis David",
  "yil": "1787",
  "muze": "Metropolitan Museum, New York",
  "yol": "8/8c/David_-_The_Death_of_Socrates.jpg",
  "yazi": "soktares-in-olumu"
 },
 {
  "id": "yatak-odasi",
  "tr": "Arles'daki Yatak Odası",
  "en": "Bedroom in Arles",
  "sanatci": "Vincent van Gogh",
  "yil": "1888",
  "muze": "Van Gogh Müzesi, Amsterdam",
  "yol": "7/76/Vincent_van_Gogh_-_De_slaapkamer_-_Google_Art_Project.jpg",
  "yazi": null
 },
 {
  "id": "kafe-terasi",
  "tr": "Gece Kafe Terası",
  "en": "Café Terrace at Night",
  "sanatci": "Vincent van Gogh",
  "yil": "1888",
  "muze": "Kröller-Müller Müzesi, Otterlo",
  "yol": "0/09/Van_Gogh_-_Terrasse_des_Caf%C3%A9s_an_der_Place_du_Forum_in_Arles_am_Abend1.jpeg",
  "yazi": null
 },
 {
  "id": "judith",
  "tr": "Holofernes'in Başını Kesen Judith",
  "en": "Judith Beheading Holofernes",
  "sanatci": "Caravaggio",
  "yil": "yaklaşık 1599",
  "muze": "Palazzo Barberini, Roma",
  "yol": "7/78/Judith_Beheading_Holofernes_-_Caravaggio.jpg",
  "yazi": null
 },
 {
  "id": "medusa",
  "tr": "Medusa",
  "en": "Medusa",
  "sanatci": "Caravaggio",
  "yil": "1597",
  "muze": "Uffizi, Floransa",
  "yol": "4/42/Medusa_by_Caravaggio_2.jpg",
  "yazi": "medusa-nin-intikami"
 },
 {
  "id": "uyuyan-cingene",
  "tr": "Uyuyan Çingene",
  "en": "The Sleeping Gypsy",
  "sanatci": "Henri Rousseau",
  "yil": "1897",
  "muze": "MoMA, New York",
  "yol": "0/06/La_Boh%C3%A9mienne_endormie.jpg",
  "yazi": null
 },
 {
  "id": "ikarus",
  "tr": "İkarus'un Düşüşüyle Manzara",
  "en": "Landscape with the Fall of Icarus",
  "sanatci": "Pieter Bruegel (atfedilen)",
  "yil": "yaklaşık 1560",
  "muze": "Belçika Kraliyet Güzel Sanatlar Müzesi, Brüksel",
  "yol": "c/c2/Pieter_Bruegel_de_Oude_-_De_val_van_Icarus.jpg",
  "yazi": "ikarusun-dususu-sirasinda-bir-manzara"
 },
 {
  "id": "uzun-boyunlu",
  "tr": "Uzun Boyunlu Meryem",
  "en": "Madonna with the Long Neck",
  "sanatci": "Parmigianino",
  "yil": "1534-1540",
  "muze": "Uffizi, Floransa",
  "yol": "6/6b/Parmigianino_-_Madonna_dal_collo_lungo_-_Google_Art_Project.jpg",
  "yazi": "uzun-boyunlu-meryem"
 },
 {
  "id": "nilufer",
  "tr": "Nilüferler",
  "en": "Water Lilies",
  "sanatci": "Claude Monet",
  "yil": "1906",
  "muze": "Art Institute of Chicago",
  "yol": "a/aa/Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg",
  "yazi": "claude-monet-ve-niluferler"
 }
]

/** 1. gün: 2 Aralık 2026 (İstanbul saatiyle). */
const BASLANGIC = Date.UTC(2026, 11, 2)

/** İstanbul'a göre bugünün oyun numarası (1'den başlar). */
export function bugununNumarasi(simdi = new Date()): number {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(simdi)
  const [y, m, d] = p.split('-').map(Number)
  return Math.floor((Date.UTC(y, m - 1, d) - BASLANGIC) / 86400000) + 1
}

export function numaraninTablosu(n: number): Tablo {
  const i = ((n - 1) % TABLOLAR.length + TABLOLAR.length) % TABLOLAR.length
  return TABLOLAR[i]
}

export const gorselUrl = (t: Tablo) => {
  const dosya = t.yol.split('/').pop()
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${t.yol}/960px-${dosya}`
}

/** Tahmin araması için sadeleştirme (Türkçe karakterler, büyük/küçük harf). */
export function sade(s: string) {
  return s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()
}

/* ---------- İngilizce sürüm (/en/guess-the-painting) ----------
   Aynı tablo, aynı gün numarası; yalnızca metinler İngilizce. Müze, yıl ve
   sanatçı alanları Türkçe tutulduğu için burada çevriliyor. */

const MUZE_EN: Record<string, string> = {
  'Santa Maria delle Grazie, Milano': 'Santa Maria delle Grazie, Milan',
  'Norveç Ulusal Müzesi, Oslo': 'National Museum of Norway, Oslo',
  'Belvedere, Viyana': 'Belvedere, Vienna',
  'Mauritshuis, Lahey': 'Mauritshuis, The Hague',
  'Uffizi, Floransa': 'Uffizi Gallery, Florence',
  'Çok sayıda baskı (Met, British Museum…)': 'Many impressions (the Met, British Museum and others)',
  'Sistina Şapeli, Vatikan': 'Sistine Chapel, Vatican City',
  'Pera Müzesi, İstanbul': 'Pera Museum, Istanbul',
  'National Gallery, Londra': 'National Gallery, London',
  'Tate Britain, Londra': 'Tate Britain, London',
  'Vatikan Müzeleri': 'Vatican Museums',
  'Kunsthistorisches Museum, Viyana': 'Kunsthistorisches Museum, Vienna',
  'Wallace Collection, Londra': 'Wallace Collection, London',
  'Belçika Kraliyet Güzel Sanatlar Müzesi, Brüksel': 'Royal Museums of Fine Arts of Belgium, Brussels',
  'Metropolitan Museum, New York': 'Metropolitan Museum of Art, New York',
  'Van Gogh Müzesi, Amsterdam': 'Van Gogh Museum, Amsterdam',
  'Kröller-Müller Müzesi, Otterlo': 'Kröller-Müller Museum, Otterlo',
  'Palazzo Barberini, Roma': 'Palazzo Barberini, Rome',
}

export const enMuze = (t: Tablo) => MUZE_EN[t.muze] ?? t.muze
export const enYil = (t: Tablo) => t.yil.replace(/^yaklaşık /, 'c. ').replace(/(\d{3,4})'ler$/, '$1s')
export const enSanatci = (t: Tablo) => t.sanatci.replace('(atfedilen)', '(attributed)')

/** İngilizce oyunda tahmin araması: İngilizce ad ve sanatçı. */
export function sadeEn(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()
}
