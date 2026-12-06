/*
  Panelden yapılan her değişiklikten sonra çağrılır (app/api/yenile ->
  lib/onbellekSunucu.ts). Değişen sayfaların yollarını ver; ana sayfa ve
  liste sayfaları her seferinde ayrıca temizlenir. hepsi = true bütün siteyi
  temizler: yalnızca site ayarları, kategori ve yazar düzenlemesi için.
  Sayfalar 1 gün önbellekte kaldığı için bu çağrı olmadan panel değişikliği
  siteye en geç bir gün sonra yansır.
*/
export function onbellegiYenile(yollar: string[] = [], hepsi = false) {
  return fetch('/api/yenile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ yollar, hepsi }),
  }).catch(() => {})
}
