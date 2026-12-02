import Link from 'next/link'
import { sayfaYolu } from '@/lib/sayfalama'

// Liste sayfalarının altındaki sayfa bağlantıları. Gerçek <a> bağlantıları:
// Google bütün sayfaları gezip içindeki yazıları/testleri bulabilsin.
export default function Sayfalama({ sayfa, toplamSayfa, taban, dil = 'tr' }: {
  sayfa: number; toplamSayfa: number; taban: string; dil?: 'tr' | 'en'
}) {
  if (toplamSayfa <= 1) return null
  const onEk = dil === 'en' ? 'page' : 'sayfa'
  const href = (n: number) => sayfaYolu(taban, n, onEk)
  // 1 … s-1 s s+1 … son
  const sayilar = [...new Set([1, sayfa - 1, sayfa, sayfa + 1, toplamSayfa])].filter(n => n >= 1 && n <= toplamSayfa).sort((a, b) => a - b)
  const kutu: React.CSSProperties = {
    minWidth: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: 50, border: '1px solid var(--border)', padding: '0 0.9rem', fontSize: '0.85rem',
    color: 'var(--text)', background: 'white', textDecoration: 'none',
  }
  return (
    <nav aria-label={dil === 'en' ? 'Pagination' : 'Sayfalar'} style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '3rem' }}>
      {sayfa > 1 && <Link href={href(sayfa - 1)} rel="prev" style={kutu}>{dil === 'en' ? '← Previous' : '← Önceki'}</Link>}
      {sayilar.map((n, i) => (
        <span key={n} style={{ display: 'inline-flex', gap: '0.5rem' }}>
          {i > 0 && n - sayilar[i - 1] > 1 && <span style={{ ...kutu, border: 'none', background: 'none' }}>…</span>}
          {n === sayfa
            ? <span aria-current="page" style={{ ...kutu, background: 'var(--text)', color: 'var(--bg)', borderColor: 'var(--text)' }}>{n}</span>
            : <Link href={href(n)} style={kutu}>{n}</Link>}
        </span>
      ))}
      {sayfa < toplamSayfa && <Link href={href(sayfa + 1)} rel="next" style={kutu}>{dil === 'en' ? 'Next →' : 'Sonraki →'}</Link>}
    </nav>
  )
}
