export const revalidate = 300

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { testListesi } from '@/lib/testVeri'
import { TEST_KATEGORILERI, testKategorisi } from '@/lib/testKategori'
import { coverStyle } from '@/lib/coverUrl'
import { sayfaMetadata, kirintiSemasi, mutlakAdres } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'

/* Test kategori sayfaları. Tanımlar lib/testKategori.ts'te. */

export function generateStaticParams() {
  return []
}

type P = { params: Promise<{ tur: string }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const k = testKategorisi((await params).tur)
  if (!k) return { title: 'Sayfa bulunamadı' }
  return sayfaMetadata({ baslik: k.metaBaslik, aciklama: k.aciklama, yol: `/testler/${k.tur}` })
}

export default async function TestKategoriSayfasi({ params }: P) {
  const k = testKategorisi((await params).tur)
  if (!k) notFound()
  const testler = (await testListesi('tr')).filter(k.uygun)
    // Çok çözülen önce: okur en sevilenle başlasın
    .sort((a, b) => (b.play_count ?? 0) - (a.play_count ?? 0))

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Testler', yol: '/testler' }, { ad: k.ad, yol: `/testler/${k.tur}` }])} />
      <JsonLd veri={{
        '@context': 'https://schema.org', '@type': 'ItemList', name: k.baslik,
        itemListElement: testler.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: mutlakAdres(`/test/${t.slug}`), name: t.title })),
      }} />

      <nav style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}>
        <Link href="/testler" style={{ color: 'var(--terra)' }}>Testler</Link> / {k.ad}
      </nav>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.9rem, 5vw, 2.6rem)', fontWeight: 400, marginBottom: '1rem' }}>
        {k.baslik}
      </h1>
      <div style={{ maxWidth: 720, marginBottom: '2rem' }}>
        {k.giris.map((p, i) => <p key={i} style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.75, margin: '0 0 0.8rem' }}>{p}</p>)}
      </div>

      {/* Diğer kategoriler */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
        {TEST_KATEGORILERI.filter(x => x.tur !== k.tur).map(x => (
          <Link key={x.tur} href={`/testler/${x.tur}`} style={{ fontSize: '0.78rem', padding: '0.45rem 0.9rem', borderRadius: 50, border: '1px solid var(--border)', background: 'white', color: 'var(--text)' }}>{x.ad}</Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {testler.map(q => (
          <Link key={q.id} href={`/test/${q.slug}`} style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', display: 'block', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ height: 150, ...coverStyle({ cover_url: q.cover_url, category: q.category }) }} />
            <div style={{ padding: '1.2rem' }}>
              <span style={{ display: 'inline-block', fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', fontWeight: 700, marginBottom: '0.5rem' }}>
                {q.type === 'bilgi' ? 'quiz' : 'kişilik testi'}
              </span>
              <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 400, lineHeight: 1.35, margin: '0 0 0.4rem' }}>{q.title}</h2>
              {q.description && <p style={{ fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>{q.description.slice(0, 100)}{q.description.length > 100 ? '…' : ''}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
