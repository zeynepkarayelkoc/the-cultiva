'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

/*
  "Google ile devam et" düğmesi (Google Identity Services).

  Neden yönlendirmeli OAuth değil: Supabase'in yönlendirme akışında Google ekranı
  "ksprrl….supabase.co'ya giriş yap" yazıyordu, çünkü dönüş adresi Supabase'te.
  Bu düğmede Google girişi sitenin içinde, açılan pencerede yapılıyor ve ekranda
  thecultiva.com görünüyor. Google'dan gelen kimlik belirteci Supabase'e
  signInWithIdToken ile veriliyor; dönüş adresi gerekmiyor.

  Client ID gizli değil (tarayıcıya zaten gider). Supabase → Auth → Providers →
  Google'daki "Client IDs" listesinde de bu ID olmalı.
*/
const GOOGLE_CLIENT_ID = '500274429822-l0i7123rq3g1vl8bmpdbdsu82r3ha6f1.apps.googleusercontent.com'

type GoogleId = {
  initialize: (o: Record<string, unknown>) => void
  renderButton: (el: HTMLElement, o: Record<string, unknown>) => void
}
declare global { interface Window { google?: { accounts: { id: GoogleId } } } }

async function sha256Hex(s: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
}

export default function GoogleGirisDugmesi({ metin = 'continue_with', onHata }: { metin?: 'continue_with' | 'signup_with' | 'signin_with'; onHata?: (m: string) => void }) {
  const kutu = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const [hazir, setHazir] = useState(false)

  useEffect(() => {
    let iptal = false
    const kur = async () => {
      if (!window.google || !kutu.current || iptal) return
      const ham = crypto.getRandomValues(new Uint8Array(16)).reduce((s, x) => s + x.toString(16).padStart(2, '0'), '')
      const ozet = await sha256Hex(ham)
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        nonce: ozet,
        use_fedcm_for_prompt: true,
        callback: async (yanit: { credential: string }) => {
          const supabase = createClient()
          const { error } = await supabase.auth.signInWithIdToken({ provider: 'google', token: yanit.credential, nonce: ham })
          if (error) onHata?.('Google ile giriş tamamlanamadı, tekrar dene ya da e-postayla giriş yap.')
          else router.push('/panel')
        },
      })
      kutu.current.innerHTML = ''
      window.google.accounts.id.renderButton(kutu.current, {
        type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: metin,
        width: Math.min(340, kutu.current.offsetWidth || 340), locale: 'tr', logo_alignment: 'center',
      })
      setHazir(true)
    }
    if (window.google) kur()
    else {
      const mevcut = document.querySelector<HTMLScriptElement>('script[src="https://accounts.google.com/gsi/client"]')
      const s = mevcut ?? Object.assign(document.createElement('script'), { src: 'https://accounts.google.com/gsi/client', async: true, defer: true })
      s.addEventListener('load', kur)
      if (!mevcut) document.head.appendChild(s)
    }
    return () => { iptal = true }
  }, [metin, router, onHata])

  return <div ref={kutu} style={{ display: 'flex', justifyContent: 'center', minHeight: 44, opacity: hazir ? 1 : 0.4 }} />
}
