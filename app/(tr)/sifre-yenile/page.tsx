'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

/*
  Şifre sıfırlama e-postasındaki bağlantı /auth/callback?type=recovery üzerinden
  oturumu açıp buraya getirir. Burada yeni şifre belirlenir.
*/
export default function SifreYenilePage() {
  const supabase = createClient()
  const router = useRouter()
  const [oturum, setOturum] = useState<boolean | null>(null)
  const [sifre, setSifre] = useState('')
  const [tekrar, setTekrar] = useState('')
  const [hata, setHata] = useState('')
  const [tamam, setTamam] = useState(false)
  const [yukleniyor, setYukleniyor] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setOturum(!!data.user))
  }, [supabase])

  const kaydet = async (e: React.FormEvent) => {
    e.preventDefault()
    setHata('')
    if (sifre.length < 6) { setHata('Şifre en az 6 karakter olmalı.'); return }
    if (sifre !== tekrar) { setHata('Şifreler aynı değil.'); return }
    setYukleniyor(true)
    const { error } = await supabase.auth.updateUser({ password: sifre })
    setYukleniyor(false)
    if (error) { setHata('Şifre güncellenemedi. Bağlantının süresi dolmuş olabilir; yeniden şifre sıfırlama iste.'); return }
    setTamam(true)
    setTimeout(() => router.push('/panel'), 1500)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'var(--bg)' }}>
      <div style={{ width: '100%', maxWidth: 420, background: 'white', borderRadius: 20, padding: '3rem 2.5rem', border: '1px solid var(--border)', boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link href="/" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.5rem', color: 'var(--terra2)' }}>The Cultiva</Link>
          <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.4rem' }}>Yeni şifre belirle</p>
        </div>

        {oturum === null && <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--muted)' }}>...</p>}

        {oturum === false && (
          <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            <p>Bu bağlantının süresi dolmuş ya da daha önce kullanılmış.</p>
            <p style={{ marginTop: '1rem' }}><Link href="/giris" style={{ color: 'var(--terra)', textDecoration: 'underline' }}>Yeniden şifre sıfırlama iste</Link></p>
          </div>
        )}

        {oturum && !tamam && (
          <form onSubmit={kaydet} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="password" placeholder="yeni şifre" value={sifre} onChange={e => setSifre(e.target.value)} required minLength={6} style={inp} autoComplete="new-password" />
            <input type="password" placeholder="yeni şifre (tekrar)" value={tekrar} onChange={e => setTekrar(e.target.value)} required minLength={6} style={inp} autoComplete="new-password" />
            {hata && <p style={{ fontSize: '0.78rem', color: '#c0392b', textAlign: 'center' }}>{hata}</p>}
            <button type="submit" disabled={yukleniyor} style={{ padding: '0.85rem', background: 'var(--text)', color: 'var(--bg)', border: 'none', borderRadius: 50, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.5rem', opacity: yukleniyor ? 0.7 : 1 }}>
              {yukleniyor ? '...' : 'şifreyi kaydet'}
            </button>
          </form>
        )}

        {tamam && <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--sage)' }}>Şifren güncellendi. Paneline yönlendiriliyorsun…</p>}
      </div>
    </div>
  )
}

const inp: React.CSSProperties = {
  width: '100%', padding: '0.85rem 1rem', border: '1px solid var(--border)', borderRadius: 10,
  fontSize: '0.88rem', background: 'var(--bg)', outline: 'none', fontFamily: 'inherit',
}
