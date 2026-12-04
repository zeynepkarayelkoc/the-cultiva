'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

/*
  Google / Apple ile giriş. Supabase Auth'ta sağlayıcı açılmadan düğme çalışmaz:
  Supabase → Authentication → Sign In / Providers → Google (Client ID + Secret,
  Google Cloud'da OAuth istemcisi). Apple için Apple Developer hesabı gerekiyor;
  hazır olunca APPLE_AKTIF = true. Dönüş adresi /auth/callback (code akışı).
*/
const GOOGLE_AKTIF = false  // Supabase'te Google sağlayıcısı açılınca true
const APPLE_AKTIF = false

export default function GirisPage() {
  const [mode, setMode] = useState<'giris' | 'kayit' | 'sifre'>('giris')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()
  const supabase = createClient()

  // /auth/callback doğrulamayı tamamlayamazsa buraya ?dogrulama=hata ile döner
  useEffect(() => {
    const d = new URLSearchParams(window.location.search).get('dogrulama')
    if (d === 'tamam') setSuccess('E-postan doğrulandı. Şimdi e-posta ve şifrenle giriş yapabilirsin.')
    else if (d === 'hata') setError('Doğrulama bağlantısının süresi dolmuş ya da daha önce kullanılmış. E-postan doğrulandıysa doğrudan giriş yapabilirsin; olmadıysa yeniden kayıt ol, yeni bağlantı gelsin.')
  }, [])

  const sosyalGiris = async (provider: 'google' | 'apple') => {
    setError(''); setSuccess('')
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/panel` },
    })
    if (error) setError('Şu an bu yöntemle giriş yapılamıyor, e-postayla dene.')
  }

  const handle = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError(''); setSuccess('')

    if (mode === 'sifre') {
      // Şifre sıfırlama e-postası. Bağlantı /auth/callback'e (type=recovery) gelir,
      // oturum açılır ve /sifre-yenile sayfasına geçilir.
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/sifre-yenile`,
      })
      if (error) setError('Şu an e-posta gönderilemedi, birazdan tekrar dene.')
      else setSuccess('Bu adrese kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderdik. E-postanı kontrol et.')
      setLoading(false)
      return
    }

    if (mode === 'giris') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError('E-posta veya şifre hatalı.')
      else router.push('/panel')
    } else {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: {
          data: { full_name: name },
          // Doğrulama bağlantısı siteye dönsün (bkz. app/auth/callback/route.ts)
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        }
      })
      if (error) setError(error.message)
      else setSuccess('Kayıt başarılı! E-postana gelen bağlantıya tıkla. Göremiyorsan Spam/Gereksiz klasörüne bak.')
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', background: 'var(--bg)',
    }}>
      <div style={{
        width: '100%', maxWidth: 420, background: 'white',
        borderRadius: 20, padding: '3rem 2.5rem',
        border: '1px solid var(--border)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <Link href="/" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.5rem', color: 'var(--terra2)' }}>
            The Cultiva
          </Link>
          <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.4rem' }}>
            {mode === 'giris' ? 'Hesabına giriş yap' : mode === 'kayit' ? 'Yeni hesap oluştur' : 'Şifreni sıfırla'}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', background: 'var(--cream)', borderRadius: 50, padding: '4px', marginBottom: '2rem' }}>
          {(['giris', 'kayit'] as const).map(m => (
            <button key={m} onClick={() => { setMode(m); setError(''); setSuccess('') }} style={{
              flex: 1, padding: '0.55rem', borderRadius: 50,
              background: mode === m ? 'white' : 'transparent',
              border: 'none', fontSize: '0.78rem', letterSpacing: '0.08em',
              color: mode === m ? 'var(--text)' : 'var(--muted)',
              fontWeight: mode === m ? 600 : 400,
              boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.2s',
            }}>
              {m === 'giris' ? 'giriş yap' : 'kayıt ol'}
            </button>
          ))}
        </div>

        {mode !== 'sifre' && (GOOGLE_AKTIF || APPLE_AKTIF) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.4rem' }}>
            {GOOGLE_AKTIF && (
              <button type="button" onClick={() => sosyalGiris('google')} style={sosyalBtn}>
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
                Google ile {mode === 'kayit' ? 'kayıt ol' : 'devam et'}
              </button>
            )}
            {APPLE_AKTIF && (
              <button type="button" onClick={() => sosyalGiris('apple')} style={{ ...sosyalBtn, background: '#000', color: '#fff', border: '1px solid #000' }}>
                <svg width="16" height="18" viewBox="0 0 384 512" aria-hidden="true" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                Apple ile {mode === 'kayit' ? 'kayıt ol' : 'devam et'}
              </button>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--muted)', fontSize: '0.72rem', marginTop: '0.4rem' }}>
              <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />ya da e-postayla<span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>
          </div>
        )}

        <form onSubmit={handle} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'kayit' && (
            <input
              type="text" placeholder="adın" value={name} onChange={e => setName(e.target.value)}
              required style={inputStyle}
            />
          )}
          <input
            type="email" placeholder="e-posta" value={email} onChange={e => setEmail(e.target.value)}
            required style={inputStyle}
          />
          {mode !== 'sifre' && (
            <input
              type="password" placeholder="şifre" value={password} onChange={e => setPassword(e.target.value)}
              required minLength={6} style={inputStyle}
            />
          )}
          {mode === 'sifre' && (
            <p style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
              Hesabının e-posta adresini yaz, sana yeni şifre belirleme bağlantısı gönderelim.
            </p>
          )}

          {error && <p style={{ fontSize: '0.78rem', color: '#c0392b', textAlign: 'center' }}>{error}</p>}
          {success && <p style={{ fontSize: '0.78rem', color: 'var(--sage)', textAlign: 'center' }}>{success}</p>}

          <button type="submit" disabled={loading} style={{
            padding: '0.85rem', background: 'var(--text)', color: 'var(--bg)',
            border: 'none', borderRadius: 50, fontSize: '0.8rem',
            letterSpacing: '0.12em', textTransform: 'uppercase',
            marginTop: '0.5rem', transition: 'background 0.2s',
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? '...' : mode === 'giris' ? 'giriş yap' : mode === 'kayit' ? 'kayıt ol' : 'bağlantı gönder'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.2rem', fontSize: '0.78rem' }}>
          {mode === 'sifre' ? (
            <button type="button" onClick={() => { setMode('giris'); setError(''); setSuccess('') }} style={linkBtn}>← girişe dön</button>
          ) : mode === 'giris' ? (
            <button type="button" onClick={() => { setMode('sifre'); setError(''); setSuccess('') }} style={linkBtn}>şifremi unuttum</button>
          ) : null}
        </p>
      </div>
    </div>
  )
}

const sosyalBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
  width: '100%', padding: '0.8rem', borderRadius: 50, border: '1px solid var(--border)',
  background: 'white', color: 'var(--text)', fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit',
}

const linkBtn: React.CSSProperties = {
  background: 'none', border: 'none', color: 'var(--muted)', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.78rem', fontFamily: 'inherit',
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '0.85rem 1rem',
  border: '1px solid var(--border)', borderRadius: 10,
  fontSize: '0.88rem', background: 'var(--bg)',
  outline: 'none', transition: 'border-color 0.2s',
  fontFamily: 'inherit',
}
