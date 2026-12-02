import { createPublicClient } from '@/lib/supabase/public'
import { kartResmi } from '@/lib/ogKart'

// Bir test sonucunun paylaşım görseli: /og/sonuc/<outcome id>
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createPublicClient(3600)
  const { data: o } = await supabase
    .from('quiz_outcomes')
    .select('title, color, quizzes(title, type, lang)')
    .eq('id', id)
    .maybeSingle()
  const q = (Array.isArray(o?.quizzes) ? o?.quizzes[0] : o?.quizzes) as { title: string; type: string; lang: string | null } | undefined
  if (!o || !q) return new Response('Bulunamadı', { status: 404 })
  const en = q.lang === 'en'
  const bilgi = q.type === 'bilgi'
  return kartResmi({
    ust: q.title,
    baslik: en ? (bilgi ? `My result: ${o.title}` : `I got ${o.title}`) : (bilgi ? `Sonucum: ${o.title}` : `Ben ${o.title} çıktım`),
    alt: en ? 'What do you get? →' : 'Sen ne çıkacaksın? →',
    renk: o.color,
  })
}
