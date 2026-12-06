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
  // Yalnızca site içi yol: "//kotu.com" ve "/\kotu.com" tarayıcıda başka siteye
  // gider (açık yönlendirme), bu yüzden reddedilir. Son olarak çözülen adresin
  // bizim alan adımızda kaldığı da kontrol edilir.
  const siteIci = /^\/(?![/\\])/.test(sonra) && new URL(sonra, url.origin).origin === url.origin
  const hedef = siteIci ? sonra : '/panel'

  const supabase = await createClient()

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(new URL(hedef, url.origin))
    // Supabase bize ?code= ile döndüyse e-posta ZATEN doğrulanmıştır; yalnızca oturum
    // açılamadı. En sık nedeni: bağlantının kayıt olunan tarayıcıdan farklı bir yerde
    // (telefondaki e-posta uygulaması, Gmail'in iç tarayıcısı) açılması. Kullanıcıyı
    // "doğrulandı, giriş yap" mesajıyla giriş sayfasına gönder.
    return NextResponse.redirect(new URL('/giris?dogrulama=tamam', url.origin))
  }

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
    if (!error) return NextResponse.redirect(new URL(hedef, url.origin))
  }

  // Gerçek hata (süresi dolmuş/kullanılmış bağlantı). Supabase hatayı #error=... ile
  // gönderebilir; yönlendirmede # kısmı korunur, giriş sayfası okur.
  return NextResponse.redirect(new URL('/giris?dogrulama=hata', url.origin))
}
