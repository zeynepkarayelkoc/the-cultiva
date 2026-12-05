import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/*
  Tüm yazıların tam yedeği (admin). Yazıları yeniden yazmadan önce eski hâli
  saklansın diye: GET /api/yazi-yedek → { tarih, adet, yazilar: [...] } (tüm kolonlar).
  İsteğe bağlı ?slug=a,b,c ile yalnızca belirli yazılar.
  Yedek dosyası repoda yedekler/ klasörüne kaydedilir; geri yüklemek için aynı
  JSON /api/yazi-kaydet'e gönderilebilir (slug'a göre günceller).
*/
export async function GET(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 })
  const { data: profil } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profil?.role !== 'admin') return NextResponse.json({ error: 'Yetkisiz.' }, { status: 403 })

  const sluglar = new URL(req.url).searchParams.get('slug')?.split(',').map(s => s.trim()).filter(Boolean)
  const tum: Record<string, unknown>[] = []
  // Supabase tek seferde en fazla 1000 satır döndürür; sayfa sayfa al
  for (let bas = 0; ; bas += 500) {
    let q = supabase.from('posts').select('*').order('created_at', { ascending: true }).range(bas, bas + 499)
    if (sluglar?.length) q = q.in('slug', sluglar)
    const { data, error } = await q
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    tum.push(...(data ?? []))
    if (!data || data.length < 500) break
  }
  return NextResponse.json({ tarih: new Date().toISOString(), adet: tum.length, yazilar: tum })
}
