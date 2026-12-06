// Liste sayfalarında sayfalama. Liste verisi önbellekli tek sorguyla geliyor
// (createPublicClient(86400)); burada yalnızca ekrana basılan dilim seçiliyor.
// Böylece HTML küçülüyor, veri önbelleği tek kalıyor.
export const SAYFA_BOYU = 24

/** "/sayfa/2" parametresini sayıya çevirir; geçersizse null (404 için). */
export function sayfaNo(n: string | undefined): number | null {
  if (n === undefined) return 1
  if (!/^\d+$/.test(n)) return null
  const s = Number(n)
  return s >= 2 && s <= 999 ? s : null // 1. sayfa ana adreste; /sayfa/1 yok
}

export function dilim<T>(liste: T[], sayfa: number, boy = SAYFA_BOYU) {
  const toplamSayfa = Math.max(1, Math.ceil(liste.length / boy))
  return { ogeler: liste.slice((sayfa - 1) * boy, sayfa * boy), toplamSayfa }
}

export const sayfaYolu = (taban: string, n: number, onEk: 'sayfa' | 'page' = 'sayfa') =>
  n <= 1 ? taban : `${taban}/${onEk}/${n}`
