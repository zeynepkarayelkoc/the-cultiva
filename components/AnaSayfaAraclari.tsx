import Link from 'next/link'

/* Ana sayfada hero'nun altında ince araç şeridi. Burç yazıları ana sayfada gizli kalıyor; burada yalnızca araçlar var. */
const ARACLAR = [
  { href: '/tema-karti', baslik: 'Tema kartın ne?', alt: 'Doğum tarihinden tarot kartın', simge: '✦' },
  { href: '/yil-karti', baslik: '2027 yıl kartın', alt: 'Yeni yıl seni nasıl karşılayacak?', simge: '☾' },
  { href: '/burc-uyumu', baslik: 'Burç uyumu', alt: 'İki burç, aşk ve arkadaşlık', simge: '♈' },
]

export default function AnaSayfaAraclari() {
  return (
    <section className="section-pad" style={{ maxWidth: 1100, margin: '0 auto', padding: '2.2rem 2.5rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.9rem', gap: '1rem' }}>
        <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)' }}>keşfet</span>
        <Link href="/astroloji" style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>tüm araçlar →</Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.8rem' }}>
        {ARACLAR.map(a => (
          <Link key={a.href} href={a.href} style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', background: 'white', border: '1px solid var(--border)', borderRadius: 14, padding: '1rem 1.2rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span aria-hidden style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.6rem', color: 'var(--terra)', width: 28, textAlign: 'center' }}>{a.simge}</span>
            <span>
              <strong style={{ display: 'block', fontWeight: 500 }}>{a.baslik}</strong>
              <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{a.alt}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
