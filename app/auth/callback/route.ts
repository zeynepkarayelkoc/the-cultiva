import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/*
  E-posta doğrulama dönüşü.

  Kayıt olan kişi e-postadaki bağlantıya tıklayınca Supabase onu buraya
  ?code=... ile (PKCE akışı) ya da ?token_hash=...&type=signup ile gönderir.
  Burada oturumu açıp üye paneline yönlendiriyoruz.

  Eskiden böyle bir adres yoktu ve Supabase'teki "Site URL" localhost:3000'di;
  doğrulama bağlantısı ziyaretçiyi açılmayan bir adrese götürüyordu.
*/
export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const code = url.searchParams.get('code')
  const tokenHash = url.searchParams.get('token_hash')
  const type = url.searchParams.get('type') as 'signup' | 'email' | 'recovery' | 'email_change' | null
  const sonra = url.searchParams.get('next') || '/panel'
  const hedef = sonra.startsWith('/') ? sonra : '/panel'

  const supabase = await createClient()
  let hata: string | null = null

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    hata = error?.message ?? null
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
    hata = error?.message ?? null
  } else {
    hata = 'eksik'
  }

  if (hata) return NextResponse.redirect(new URL('/giris?dogrulama=hata', url.origin))
  return NextResponse.redirect(new URL(hedef, url.origin))
}
