'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { burcBul, ciftCoz, ciftSlug } from '@/lib/burclar'
import { signOf, signBySlug, parsePair, pairSlug } from '@/lib/zodiac'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { yolDili } from '@/lib/translations'
import { cardBySlug, cardByTrSlug } from '@/lib/tarotBirthCard'
import { ASTROLOJI_YOLLARI, ASTROLOGY_PATHS } from '@/components/AstrolojiAraclari'

function enKarsilik(yol: string) {
  if (yol === '/gunun-tablosu') return '/en/guess-the-painting'
  if (yol === '/isim-uyumu') return '/en/name-compatibility'
  if (yol === '/astroloji') return '/en/astrology'
  if (yol === '/yil-karti') return '/en/tarot-year-card'
  if (yol.startsWith('/yasam-yolu-sayisi')) return yol.replace('/yasam-yolu-sayisi', '/en/life-path-number')
  if (yol.startsWith('/melek-sayilari')) return yol.replace('/melek-sayilari', '/en/angel-numbers')
  if (yol.startsWith('/tema-karti')) { const c = cardByTrSlug(yol.split('/')[2] ?? ''); return c ? `/en/tarot-birth-card/${c.slug}` : '/en/tarot-birth-card' }
  if (yol.startsWith('/burc-uyumu')) {
    const s = yol.split('/')[2]
    if (!s) return '/en/zodiac-compatibility'
    const tek = burcBul(s); if (tek) return `/en/zodiac-compatibility/${signOf(tek).slug}`
    const c = ciftCoz(s); if (c) return `/en/zodiac-compatibility/${pairSlug(signOf(c[0]), signOf(c[1]))}`
  }
  return '/en'
}
function trKarsilik(yol: string) {
  if (yol === '/en/guess-the-painting') return '/gunun-tablosu'
  if (yol === '/en/name-compatibility') return '/isim-uyumu'
  if (yol === '/en/astrology') return '/astroloji'
  if (yol === '/en/tarot-year-card') return '/yil-karti'
  if (yol.startsWith('/en/life-path-number')) return yol.replace('/en/life-path-number', '/yasam-yolu-sayisi')
  if (yol.startsWith('/en/angel-numbers')) return yol.replace('/en/angel-numbers', '/melek-sayilari')
  if (yol.startsWith('/en/tarot-birth-card')) { const c = cardBySlug(yol.split('/')[3] ?? ''); return c ? `/tema-karti/${c.trSlug}` : '/tema-karti' }
  if (yol.startsWith('/en/zodiac-compatibility')) {
    const s = yol.split('/')[3]
    if (!s) return '/burc-uyumu'
    const tek = signBySlug(s); if (tek) return `/burc-uyumu/${tek.tr.slug}`
    const c = parsePair(s); if (c) return `/burc-uyumu/${ciftSlug(c[0].tr, c[1].tr)}`
  }
  return '/'
}

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  // Sayfa değişince mobil menüyü kapat
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  // İngilizce sayfalarda (/en/... ve İngilizce yazılar) menü İngilizce.
  // Türkçe menü eskisiyle aynı; yalnızca sağa küçük bir "EN" bağlantısı eklendi.
  const en = yolDili(pathname) === 'en'
  const aktif = (href: string) => href === '/en' ? pathname === '/en'
    : href === '/astroloji' ? ASTROLOJI_YOLLARI.some(y => pathname.startsWith(y))
    : href === '/en/astrology' ? ASTROLOGY_PATHS.some(y => pathname.startsWith(y))
    : pathname.startsWith(href)

  const categories = [
    { href: '/yasam', label: 'yaşam' },
    { href: '/seyahat', label: 'seyahat' },
    { href: '/sanat', label: 'sanat' },
    { href: '/sinema', label: 'sinema' },
    { href: '/rehber', label: 'rehber' },
    { href: '/kitap', label: 'kitap' },
  ]
  const enMenu = [
    { href: '/en', label: 'articles' },
    { href: '/en/quizzes', label: 'quizzes' },
    { href: '/en/guess-the-painting', label: 'guess the painting' },
    { href: '/en/astrology', label: 'astrology' },
  ]
  const masaustuMenu = en ? enMenu : [...categories.slice(0, 3), { href: '/testler', label: 'testler' }, { href: '/astroloji', label: 'astroloji' }, { href: '/gunun-tablosu', label: 'günün tablosu' }]
  const mobilMenu = en ? enMenu : [...categories, { href: '/testler', label: 'testler' }, { href: '/astroloji', label: 'astroloji' }, { href: '/gunun-tablosu', label: 'günün tablosu' }]
  // Oyun ve uyum sayfalarında dil düğmesi diğer dildeki karşılığa gitsin
  const dilBaglanti = en
    ? { href: trKarsilik(pathname), label: 'türkçe', hrefLang: 'tr' }
    : { href: enKarsilik(pathname), label: 'EN', hrefLang: 'en' }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      minHeight: 64, padding: '0 2.5rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'rgba(245,240,232,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border)',
    }} className="site-nav">
      <Link href={en ? '/en' : '/'} style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src="/logo.png"
          alt="The Cultiva"
          style={{ height: 36, width: 'auto', mixBlendMode: 'multiply' }}
        />
      </Link>

      {/* Masaüstü orta menü */}
      <ul className="nav-desktop" style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
        {masaustuMenu.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="nav-link" style={{
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: aktif(href) ? 'var(--terra)' : 'var(--muted)',
            }}>{label}</Link>
          </li>
        ))}
      </ul>

      {/* Masaüstü sağ aksiyonlar */}
      <div className="nav-desktop" style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
        <Link href={dilBaglanti.href} hrefLang={dilBaglanti.hrefLang} style={{
          fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)',
        }}>{dilBaglanti.label}</Link>
        {en ? null : user ? (
          <>
            <Link href="/panel" style={{
              fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              color: 'var(--terra)',
            }}>panelim</Link>
            <button onClick={handleSignOut} style={{
              fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              color: 'var(--muted)', background: 'none', border: 'none',
            }}>çıkış</button>
          </>
        ) : (
          <Link href="/giris" style={{
            fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'var(--terra2)',
            border: '1px solid rgba(181,115,74,0.4)',
            padding: '0.45rem 1.2rem',
            borderRadius: '50px',
            background: 'rgba(181,115,74,0.06)',
            transition: 'all 0.2s',
          }}>giriş yap</Link>
        )}
      </div>

      {/* Mobil hamburger butonu */}
      <button
        className="nav-toggle"
        aria-label="Menü"
        onClick={() => setMenuOpen((o) => !o)}
        style={{
          display: 'none',
          background: 'none', border: 'none', padding: '0.4rem',
          flexDirection: 'column', gap: 5,
        }}
      >
        <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'transform 0.25s', transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
        <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
        <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'transform 0.25s', transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
      </button>

      {/* Mobil açılır menü */}
      {menuOpen && (
        <div className="nav-mobile-panel" style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'rgba(245,240,232,0.98)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column',
          padding: '0.5rem 1.5rem 1.5rem',
        }}>
          {mobilMenu.map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase',
              color: aktif(href) ? 'var(--terra)' : 'var(--text)',
              padding: '0.85rem 0',
              borderBottom: '1px solid var(--border)',
            }}>{label}</Link>
          ))}
          <Link href={dilBaglanti.href} hrefLang={dilBaglanti.hrefLang} style={{ fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', padding: '0.85rem 0', borderBottom: '1px solid var(--border)' }}>{en ? 'türkçe' : 'english'}</Link>
          {en ? null : user ? (
            <>
              <Link href="/panel" style={{ fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terra)', padding: '0.85rem 0', borderBottom: '1px solid var(--border)' }}>panelim</Link>
              <button onClick={handleSignOut} style={{ textAlign: 'left', fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: 'none', padding: '0.85rem 0' }}>çıkış</button>
            </>
          ) : (
            <Link href="/giris" style={{ fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--terra2)', padding: '0.85rem 0' }}>giriş yap</Link>
          )}
        </div>
      )}
    </nav>
  )
}
