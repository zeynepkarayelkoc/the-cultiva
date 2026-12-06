// WordPress'ten gelen yazı içeriğini temizler.
// Eski site (loveinartsz.com) artık erişilemediği için oradan gelen
// görseller kırık. Bu fonksiyon o görselleri (ve onları saran figure
// bloklarını) içerikten kaldırır ki kırık resim / boşluk görünmesin.

/*
  Yazılarda kaynak olarak verilmiş ama artık 404 veren dış bağlantılar.
  Bağlantı kalkar, metin kalır; veritabanındaki içerik değişmez (geri alınabilir).
  Kaynak: Ahrefs "Page has links to broken page" raporu, 6 Aralık 2026,
  her biri tarayıcı kimliğiyle yeniden denendi. 403 verenler eklenmedi:
  çoğu yalnızca botları engelliyor, tarayıcıda açılıyor.
  Yeni kırık bağlantı çıkarsa buraya protokolsüz ve sondaki / olmadan ekle.
*/
const OLU_DIS_LINKLER = new Set([
  'evrimagaci.org/soru/rosenhan-deneyinin-amaci-ve-sonucu-nedir-evrim-agaci-youtube-kanalin-da-cevaplar-misiniz-3781',
  'biography.com/.amp/artist/paul-gauguin',
  'kidega.com/kitap/ask-ozgurluk-tekbasinalik-026626/detay',
  'kidega.com/kitap/eros-un-istirabi-334224/detay',
  'kidega.com/kitap/psikolojide-tipler-306959/detay',
  'eportfolios.capilanou.ca/annikamcfarlane/2018/11/02/camille-pissarro',
  'paratic.com/leonardo-da-vinci-kimdir',
  'kcl.ac.uk/news/did-leonardo-da-vinci-have-adhd',
  'ronhicks.com/story',
  'onedio.com/haber/8-madde-ile-rusya-nin-seytani-olarak-bilinen-oldurulemeyen-olumlu-grigory-rasputin-55358',
  'acarindex.com/dosyalar/makale/acarindex-1423869664.pdf',
  'nedenvekim.blogspot.com/2021/02/insanlk-ve-olmayan-snrlar.html',
  'd.lib.rochester.edu/camelot/text/tennyson-lancelot-and-elaine',
  'oesta.gv.at/haus-hof-und-staatsarchiv1',
])

/** Karşılaştırma için: protokol, "www." ve sondaki / atılır; &amp; çözülür. */
function linkAnahtari(href: string): string {
  return href.trim().replace(/&amp;/g, '&').replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, '').toLowerCase()
}

export function cleanContent(html: string): string {
  if (!html) return html

  let out = html

  // 1) loveinartsz.com görseli içeren <figure>...</figure> bloklarını sil.
  //    (?:(?!<\/?figure)[\s\S])*? kalıbı sayesinde eşleşme başka bir <figure>
  //    etiketinin üzerinden atlayamaz - yoksa iki figür arasındaki gerçek
  //    metin de silinirdi.
  out = out.replace(
    /<figure\b(?:(?!<\/?figure\b)[\s\S])*?loveinartsz\.com(?:(?!<\/?figure\b)[\s\S])*?<\/figure>/gi,
    ''
  )

  // 2) Kalan tekil <img ... loveinartsz.com ... > etiketlerini sil
  out = out.replace(
    /<img[^>]*loveinartsz\.com[^>]*>/gi,
    ''
  )

  // 3) style="background-image:url(...loveinartsz...)" bildirimlerini sil.
  //    Blok içindeki metin korunur, sadece kırık arka plan görseli kalkar.
  out = out.replace(
    /background-image\s*:\s*url\(\s*['"]?[^)'"]*loveinartsz\.com[^)'"]*['"]?\s*\)\s*;?/gi,
    ''
  )

  // 4) Ölü loveinartsz.com linklerini metne çevir (etiket gider, yazı kalır)
  out = out.replace(
    /<a\b[^>]*loveinartsz\.com[^>]*>([\s\S]*?)<\/a>/gi,
    '$1'
  )

  // 5) Bozuk iç bağlantıları metne çevir.
  //    WordPress aktarımından kalma "/yazi/bir-slug,1525" gibi adresler var:
  //    sonundaki virgül + sayı yüzünden hiçbir zaman eşleşmiyorlar, 404 veriyorlar.
  //    Doğru hedefi tahmin etmek yerine bağlantıyı kaldırıp yazıyı bırakıyoruz.
  out = out.replace(
    /<a\b[^>]*href="[^"]*\/yazi\/[^"]*,\d+[^"]*"[^>]*>([\s\S]*?)<\/a>/gi,
    '$1'
  )

  // 6) Hedefi anlamsız göreli bağlantıları metne çevir (ör. href="k").
  //    WordPress aktarımından kalma; tarayıcı bunu /yazi/k diye çözüp 404'e
  //    gidiyordu. Geçerli sayılanlar: /, #, http(s):, mailto:, tel:.
  out = out.replace(
    /<a\b[^>]*href="(?!\/|#|https?:|mailto:|tel:)[^"]*"[^>]*>([\s\S]*?)<\/a>/gi,
    '$1'
  )

  // 7) Artık açılmayan dış kaynak bağlantılarını metne çevir (OLU_DIS_LINKLER).
  out = out.replace(
    /<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
    (tam, href: string, metin: string) => (OLU_DIS_LINKLER.has(linkAnahtari(href)) ? metin : tam)
  )

  // 8) Görsel/link çıkınca geriye kalan boş paragrafları temizle
  out = out.replace(/<p>(\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '')

  return out
}
