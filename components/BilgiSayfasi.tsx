// Hakkında, iletişim, gizlilik gibi düz metin sayfaları için ortak kalıp.
export const ILETISIM_EPOSTA = 'iletisim@thecultiva.com' // adres açılınca değişirse burayı güncelle

export default function BilgiSayfasi({ baslik, ust, children, dil = 'tr' }: {
  baslik: string
  ust?: string
  children: React.ReactNode
  dil?: 'tr' | 'en'
}) {
  return (
    <article lang={dil} style={{ maxWidth: 720, margin: '0 auto', padding: '7rem 1.5rem 5rem', color: '#2a1f18', lineHeight: 1.75 }}>
      {ust && <p style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8b2635', marginBottom: '0.75rem' }}>{ust}</p>}
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2.4rem', lineHeight: 1.2, marginBottom: '2rem' }}>{baslik}</h1>
      <div className="bilgi-metin">{children}</div>
      <style>{`
        .bilgi-metin h2 { font-family: var(--font-playfair), 'Playfair Display', serif; font-size: 1.35rem; margin: 2.2rem 0 0.6rem; }
        .bilgi-metin p, .bilgi-metin li { font-size: 1rem; margin-bottom: 0.9rem; }
        .bilgi-metin ul { padding-left: 1.2rem; list-style: disc; }
        .bilgi-metin a { color: #8b2635; text-decoration: underline; }
      `}</style>
    </article>
  )
}
