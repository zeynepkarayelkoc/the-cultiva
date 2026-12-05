import Link from 'next/link'

/*
  Astroloji, tarot ve numeroloji araçlarının ortak listesi.
  /astroloji kategori sayfasının üstünde, /testler sayfasında ve EN'de /en/astrology'de kullanılıyor.
  Yeni bir araç eklenince yalnızca bu listeye eklemek yeterli; menüde "astroloji" aktifliği de buradan.
*/

export const ARACLAR_TR = [
  { href: '/tema-karti', baslik: 'Tema kartı', aciklama: 'Doğum tarihinden tarot kartın ve ilişki kartınız', simge: '✦' },
  { href: '/yil-karti', baslik: '2027 yıl kartı', aciklama: 'Yeni yılın seni hangi temayla karşılayacak?', simge: '☾' },
  { href: '/burc-uyumu', baslik: 'Burç uyumu', aciklama: 'İki burç, aşk ve arkadaşlık uyumu', simge: '♈' },
  { href: '/yasam-yolu-sayisi', baslik: 'Yaşam yolu sayısı', aciklama: 'Numerolojide hayat sayın kaç?', simge: '9' },
  { href: '/isim-uyumu', baslik: 'İsim uyumu', aciklama: 'İki isim, tek bir uyum puanı', simge: '♥' },
  { href: '/melek-sayilari', baslik: 'Melek sayıları', aciklama: '111, 222, 11:11 ne demek?', simge: '∞' },
]

export const ARACLAR_EN = [
  { href: '/en/tarot-birth-card', baslik: 'Tarot birth card', aciklama: 'Your birth card, soul card and relationship card', simge: '✦' },
  { href: '/en/tarot-year-card', baslik: '2027 tarot year card', aciklama: 'What theme will the new year bring you?', simge: '☾' },
  { href: '/en/zodiac-compatibility', baslik: 'Zodiac compatibility', aciklama: 'Love and friendship scores for any two signs', simge: '♈' },
  { href: '/en/life-path-number', baslik: 'Life path number', aciklama: 'Your core number in numerology', simge: '9' },
  { href: '/en/name-compatibility', baslik: 'Name compatibility', aciklama: 'Two names, one compatibility score', simge: '♥' },
  { href: '/en/angel-numbers', baslik: 'Angel numbers', aciklama: 'What do 111, 222 and 11:11 mean?', simge: '∞' },
]

/** Menüde "astroloji" hangi yollarda aktif görünsün */
export const ASTROLOJI_YOLLARI = ['/astroloji', '/tema-karti', '/yil-karti', '/burc-uyumu', '/yasam-yolu-sayisi', '/isim-uyumu', '/melek-sayilari']
export const ASTROLOGY_PATHS = ['/en/astrology', '/en/tarot-birth-card', '/en/tarot-year-card', '/en/zodiac-compatibility', '/en/name-compatibility', '/en/life-path-number', '/en/angel-numbers']

export default function AstrolojiAraclari({ dil = 'tr', baslik }: { dil?: 'tr' | 'en'; baslik?: string }) {
  const liste = dil === 'en' ? ARACLAR_EN : ARACLAR_TR
  return (
    <section>
      {baslik && <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '0 0 1rem' }}>{baslik}</h2>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.8rem' }}>
        {liste.map(a => (
          <Link key={a.href} href={a.href} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 14, padding: '1.1rem 1.2rem', textDecoration: 'none', color: 'var(--text)', display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
            <span aria-hidden style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.5rem', lineHeight: 1, color: 'var(--terra)', width: 26, textAlign: 'center' }}>{a.simge}</span>
            <span>
              <strong style={{ display: 'block', fontWeight: 500, fontSize: '0.98rem' }}>{a.baslik}</strong>
              <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--muted)', marginTop: 3, lineHeight: 1.5 }}>{a.aciklama}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
