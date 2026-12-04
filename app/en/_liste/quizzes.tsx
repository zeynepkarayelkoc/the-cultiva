import type { Metadata } from 'next'
import BelgeDili from '@/components/BelgeDili'
import { TestKartlari } from '@/components/EnKartlar'
import { testListesi } from '@/lib/testVeri'
import { sayfaMetadata } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Sayfalama from '@/components/Sayfalama'
import { dilim, sayfaYolu } from '@/lib/sayfalama'
import Link from 'next/link'
import { dilKategorileri, kategoriYolu } from '@/lib/testKategori'

export async function quizzesMetadata(sayfa: number): Promise<Metadata> {
  return sayfaMetadata({
    baslik: sayfa > 1 ? `Free Quizzes, page ${sayfa}` : 'Free Quizzes: Personality, Mythology and Art Quizzes',
    aciklama: 'Free personality quizzes, Greek mythology quizzes, character quizzes and art quizzes from The Cultiva. No sign-up, results you can share.',
    yol: sayfaYolu('/en/quizzes', sayfa, 'page'),
    dil: 'en',
  })
}

export async function EnQuizListesi({ sayfa }: { sayfa: number }) {
  const tumu = await testListesi('en')
  const { ogeler: testler, toplamSayfa } = dilim(tumu, sayfa)
  if (sayfa > toplamSayfa) notFound()
  return (
    <div lang="en" style={{ maxWidth: 1080, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <BelgeDili dil="en" />
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, marginBottom: '0.4rem' }}>
        Quizzes
      </h1>
      <p style={{ color: 'var(--muted)', fontSize: '0.95rem', margin: '0 0 2.5rem' }}>
        Personality quizzes, Greek mythology, book characters and art: find out who you are, or test what you know.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '-1.5rem 0 2.2rem' }}>
        {dilKategorileri('en').map(k => (
          <Link key={k.tur} href={kategoriYolu(k)} style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', borderRadius: 50, border: '1px solid var(--border)', background: 'white', color: 'var(--text)', textDecoration: 'none' }}>{k.ad}</Link>
        ))}
        {[['/en/zodiac-compatibility', 'Zodiac compatibility'], ['/en/name-compatibility', 'Name compatibility']].map(([h, ad]) => (
          <Link key={h} href={h} style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', borderRadius: 50, border: '1px solid var(--border)', background: 'var(--cream, #f5f0e8)', color: 'var(--text)', textDecoration: 'none' }}>{ad}</Link>
        ))}
      </div>
      {testler.length === 0
        ? <p style={{ color: 'var(--muted)' }}>New quizzes are on the way.</p>
        : <TestKartlari testler={testler} reklamli />}
      <Sayfalama sayfa={sayfa} toplamSayfa={toplamSayfa} taban="/en/quizzes" dil="en" />
    </div>
  )
}
