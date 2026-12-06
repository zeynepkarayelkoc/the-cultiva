import type { Metadata } from 'next'
import Link from 'next/link'
import BilgiSayfasi, { ILETISIM_EPOSTA } from '@/components/BilgiSayfasi'
import { sayfaMetadata } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Privacy Policy and Cookies',
    aciklama: 'What data The Cultiva collects, how we use cookies and Google ads, and your rights.',
    yol: '/en/privacy',
    dil: 'en',
    dilAlternatifleri: { tr: '/gizlilik', en: '/en/privacy', 'x-default': '/gizlilik' },
  })
}

export default function Privacy() {
  return (
    <>
      <BilgiSayfasi dil="en" baslik="Privacy policy and cookies" ust="Last updated: 1 December 2026">
        <p>This page explains what information is collected when you use thecultiva.com and how it is used. Questions: <a href={`mailto:${ILETISIM_EPOSTA}`}>{ILETISIM_EPOSTA}</a>.</p>

        <h2>Information we collect</h2>
        <ul>
          <li><strong>Accounts:</strong> if you sign up, your email address and username are stored so we can save your quiz results and show leaderboards.</li>
          <li><strong>Quiz results:</strong> quizzes taken without an account store no personal data; only the total play count increases.</li>
          <li><strong>Technical data:</strong> our hosting providers may keep standard server logs such as IP address, browser type and time of visit for security and error tracking.</li>
          <li><strong>Email:</strong> if you write to us, we use your message only to reply.</li>
        </ul>

        <h2>Cookies</h2>
        <p>We use essential cookies (to keep you signed in and remember preferences), may use measurement cookies to understand which pages are read, and advertising cookies for the Google ads described below. You can delete or block cookies in your browser settings; some features may then stop working.</p>

        <h2>Google AdSense and third-party advertising</h2>
        <ul>
          <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
          <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the internet.</li>
          <li>You may opt out of personalised advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, or opt out of some third-party vendors&apos; cookies at <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</li>
          <li>More information: <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites that use its services</a>.</li>
        </ul>
        <p>Visitors from the European Economic Area, the UK and Switzerland are asked for consent before advertising cookies are used.</p>

        <h2>Sharing</h2>
        <p>We do not sell personal data. Data is shared only with the service providers that run the site (hosting, database, advertising and analytics), some of which may be located outside your country, or with authorities where required by law.</p>

        <h2>Your rights</h2>
        <p>Under the GDPR, Turkey&apos;s data protection law (KVKK) and similar laws, you may ask to access, correct or delete your data, or object to its processing. Email <a href={`mailto:${ILETISIM_EPOSTA}`}>{ILETISIM_EPOSTA}</a>.</p>

        <h2>Children</h2>
        <p>The site is not directed at children under 13, and we do not knowingly collect their personal data.</p>

        <h2>Changes</h2>
        <p>We may update this policy; the current version is always on this page. Back to <Link href="/en">The Cultiva in English</Link>.</p>
      </BilgiSayfasi>
    </>
  )
}
