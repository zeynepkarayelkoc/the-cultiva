import { createPublicClient } from '@/lib/supabase/public'
import { kartResmi } from '@/lib/ogKart'

// Testin kendi paylaşım görseli: /og/test/<slug>
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = createPublicClient(3600)
  const { data: q } = await supabase.from('quizzes').select('title, type, lang').eq('slug', slug).maybeSingle()
  if (!q) return new Response('Bulunamadı', { status: 404 })
  const en = q.lang === 'en'
  return kartResmi({
    ust: en ? (q.type === 'bilgi' ? 'Quiz' : 'Personality quiz') : (q.type === 'bilgi' ? 'Bilgi testi' : 'Kişilik testi'),
    baslik: q.title,
    alt: en ? 'Take the quiz →' : 'Testi çöz →',
  })
}
