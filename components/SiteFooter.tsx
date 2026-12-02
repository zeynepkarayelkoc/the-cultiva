'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { yolDili } from '@/lib/translations'

// Her sayfanın altındaki ortak alt bilgi. Gizlilik/hakkında/iletişim
// bağlantıları AdSense incelemesi için her sayfadan erişilebilir olmalı.
export default function SiteFooter() {
  const path = usePathname()
  if (path?.startsWith('/admin')) return null
  const en = yolDili(path) === 'en'
  const linkler = en
    ? [['/en', 'articles'], ['/en/quizzes', 'quizzes'], ['/en/privacy', 'privacy'], ['/iletisim', 'contact'], ['/', 'türkçe']]
    : [['/hakkinda', 'hakkında'], ['/iletisim', 'iletişim'], ['/gizlilik', 'gizlilik ve çerezler'], ['/en', 'english']]
  return (
    <footer style={{ background: '#ede6d8', borderTop: '1px solid rgba(42,31,24,0.1)', padding: '2.5rem' }}>
      <div className="site-footer" style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <span style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontStyle: 'italic', color: '#8b2635', fontSize: '1.1rem' }}>The Cultiva</span>
        <p style={{ fontSize: '0.72rem', color: 'rgba(42,31,24,0.5)' }}>
          © 2026 The Cultiva · {en ? 'art, life & travel' : 'yaşam, sanat & seyahat'}
        </p>
        <nav style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {linkler.map(([href, ad]) => (
            <Link key={href} href={href} style={{ fontSize: '0.72rem', color: 'rgba(42,31,24,0.6)', letterSpacing: '0.06em' }}>{ad}</Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
