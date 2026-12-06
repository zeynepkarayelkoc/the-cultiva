/*
  Panelden yapılan her değişiklikten sonra çağrılır: sitenin önbelleğini
  temizler (app/api/yenile -> revalidatePath('/', 'layout')).
  Sayfalar 1 gün önbellekte kaldığı için (Vercel ISR kotası, Aralık 2026)
  bu çağrı olmadan panel değişikliği siteye en geç bir gün sonra yansır.
*/
export function onbellegiYenile(yollar: string[] = []) {
  return fetch('/api/yenile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ yollar }),
  }).catch(() => {})
}
