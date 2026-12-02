/*
  Google Analytics 4 olayları. gtag yoksa (reklam engelleyici, onay yok) sessizce geçer.
  Mülk: eski "loveinartsz" GA4 mülkü, ölçüm kimliği G-P101RRVZ7Y (app/layout.tsx).
*/
type Gtag = (...args: unknown[]) => void

export function olay(ad: string, veri: Record<string, string | number | null | undefined> = {}) {
  if (typeof window === 'undefined') return
  const g = (window as unknown as { gtag?: Gtag }).gtag
  try { g?.('event', ad, veri) } catch { /* ölçüm kritik değil */ }
}
