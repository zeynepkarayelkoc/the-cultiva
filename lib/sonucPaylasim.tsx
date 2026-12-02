import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createPublicClient } from '@/lib/supabase/public'
import { sayfaMetadata } from '@/lib/seo'
import BelgeDili from '@/components/BelgeDili'

/*
  Paylaşılan sonuç sayfası: /test/<slug>/sonuc/<id> ve /en/quiz/<slug>/result/<id>.
  Biri "Ben Ferhunde çıktım" diye paylaştığında önizlemede sonuç kartı görünür,
  tıklayan kişi sonucu görür ve "sen de çöz" ile teste geçer.
  Arama sonuçlarına girmez (noindex), canonical test sayfasıdır.
*/

type Veri = {
  quiz: { slug: string; title: string; description: string | null; type: string; lang: string | null }
  sonuc: { id: string; title: string; description: string | null; color: string | null }
}

async function getir(slug: string, id: string): Promise<Veri | null> {
  const supabase = createPublicClient(300)
  const { data: quiz } = await supabase.from('quizzes').select('id, slug, title, description, type, lang').eq('slug', slug).maybeSingle()
  if (!quiz) return null
  const { data: sonuc } = await supabase.from('quiz_outcomes').select('id, title, description, color').eq('id', id).eq('quiz_id', quiz.id).maybeSingle()
  if (!sonuc) return null
  return { quiz, sonuc }
}

export async function sonucMetadata(slug: string, id: string, dil: 'tr' | 'en'): Promise<Metadata> {
  const v = await getir(slug, id)
  if (!v) return { title: dil === 'en' ? 'Result not found' : 'Sonuç bulunamadı' }
  const bilgi = v.quiz.type === 'bilgi'
  const baslik = dil === 'en'
    ? (bilgi ? `My result: ${v.sonuc.title}` : `I got ${v.sonuc.title}`) + ` | ${v.quiz.title}`
    : (bilgi ? `Sonucum: ${v.sonuc.title}` : `Ben ${v.sonuc.title} çıktım`) + ` | ${v.quiz.title}`
  return sayfaMetadata({
    baslik,
    aciklama: v.sonuc.description ?? v.quiz.description ?? v.quiz.title,
    yol: dil === 'en' ? `/en/quiz/${slug}` : `/test/${slug}`,
    gorsel: `/og/sonuc/${id}`,
    indeksleme: false,
    dil,
  })
}

export async function SonucSayfasi({ slug, id, dil }: { slug: string; id: string; dil: 'tr' | 'en' }) {
  const v = await getir(slug, id)
  if (!v) notFound()
  const en = dil === 'en'
  const testYolu = en ? `/en/quiz/${slug}` : `/test/${slug}`
  const renk = v.sonuc.color || '#8b2635'
  return (
    <div style={{ maxWidth: 620, margin: '0 auto', padding: '7rem 1.5rem 5rem' }} lang={dil}>
      {en && <BelgeDili dil="en" />}
      <p style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.6rem' }}>
        {v.quiz.title}
      </p>
      <div style={{ background: 'white', border: '1px solid var(--border)', borderLeft: `6px solid ${renk}`, borderRadius: 16, padding: '2rem 1.8rem' }}>
        <p style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: renk, margin: '0 0 0.4rem' }}>
          {en ? 'A friend got' : 'Arkadaşının sonucu'}
        </p>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '2.2rem', fontWeight: 500, margin: '0 0 1rem', lineHeight: 1.2 }}>
          {v.sonuc.title}
        </h1>
        {v.sonuc.description && (
          <p style={{ fontSize: '0.95rem', lineHeight: 1.75, color: 'var(--muted)', margin: 0 }}>{v.sonuc.description}</p>
        )}
      </div>
      <Link href={testYolu} style={{
        display: 'block', textAlign: 'center', marginTop: '1.6rem', padding: '1rem', borderRadius: 50,
        background: 'var(--text)', color: 'var(--bg)', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        {en ? 'Take the quiz yourself →' : 'Sen de çöz, ne çıkacaksın? →'}
      </Link>
    </div>
  )
}
