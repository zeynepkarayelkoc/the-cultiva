import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Üye paneli koruması
  if (!user && request.nextUrl.pathname.startsWith('/panel')) {
    return NextResponse.redirect(new URL('/giris', request.url))
  }

  // Admin koruması (/admin/giris hariç)
  if (
    request.nextUrl.pathname.startsWith('/admin') &&
    !request.nextUrl.pathname.startsWith('/admin/giris')
  ) {
    if (!user) return NextResponse.redirect(new URL('/admin/giris', request.url))
    // Üyelik herkese açık: giriş yapmış olmak yetmez, admin rolü gerekir.
    // (Asıl koruma Supabase RLS; bu, paneli admin olmayana hiç göstermemek için.)
    const { data: profil } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    if (profil?.role !== 'admin') return NextResponse.redirect(new URL('/', request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/panel/:path*', '/admin/:path*'],
}
