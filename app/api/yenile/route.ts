import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { onbellegiTemizle } from '@/lib/onbellekSunucu'

/*
  Panelde bir yazı ya da test kaydedildiğinde ilgili sayfaların önbelleğini
  hemen temizler. Bu olmadan yayına alınan bir yazı, daha önce "bulunamadı"
  olarak önbelleğe girmişse birkaç yenileme döngüsü boyunca 404 kalabiliyor
  (sayfa önbelleği + veri önbelleği, ikisi de 1 gün).

  Gövde: { yollar: string[], hepsi?: boolean }  örn. ["/yazi/ciglik-tablosunun-anlami", "/sanat"]
  Ana sayfa ve liste sayfaları her çağrıda ayrıca temizlenir (lib/onbellekSunucu.ts).
  Yalnızca admin oturumuyla çalışır.
*/
export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 })
  const { data: profil } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profil?.role !== 'admin') return NextResponse.json({ error: 'Yetkisiz.' }, { status: 403 })

  let yollar: string[] = []
  let hepsi = false
  try {
    const g = await req.json()
    yollar = Array.isArray(g?.yollar) ? g.yollar : []
    hepsi = g?.hepsi === true
  } catch { /* boş gövde: sadece genel sayfalar */ }

  return NextResponse.json({ ok: true, yollar: onbellegiTemizle(yollar, hepsi) })
}
