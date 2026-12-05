'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import {
  Quiz, QuizOutcome, puanHesapla, bilgiSonucu, kisilikSonucu, VARSAYILAN_RENK,
} from '@/lib/quiz'
import { METIN, sayiYerel, testListeYolu, testYolu } from '@/lib/i18n'
import { olay } from '@/lib/olcum'
import AdBanner, { REKLAM_SLOT } from '@/components/AdBanner'

type Durum = 'giris' | 'soru' | 'sonuc'

export default function QuizPlayer({ quiz, siradaki = null }: { quiz: Quiz; siradaki?: { slug: string; title: string } | null }) {
  /*
    Oturum kontrolü burada, istemcide yapılıyor. Eskiden sunucu tarafında
    yapılıp prop olarak geliyordu ama oturum okumak çerez okumak demek ve
    çereze dokunan bir sayfa Next.js'te zorunlu dinamik oluyor; test sayfaları
    bu yüzden hiç önbelleğe alınamıyordu.

    null = henüz bilinmiyor. Bilinmeden "giriş yap" uyarısı göstermiyoruz,
    yoksa giriş yapmış kullanıcıya bir an yanlış mesaj görünür.
  */
  const [girisYapti, setGirisYapti] = useState<boolean | null>(null)
  const supabase = createClient()
  const sorular = [...quiz.quiz_questions].sort((a, b) => a.position - b.position)
  const bilgi = quiz.type === 'bilgi'
  // Arayüz dili. İngilizce testlerde giriş/sıralama bağlantıları gösterilmiyor,
  // çünkü o sayfalar yalnızca Türkçe.
  const dil = quiz.lang === 'en' ? 'en' : 'tr'
  const t = METIN[dil]
  const tr = dil === 'tr'

  const [durum, setDurum] = useState<Durum>('giris')
  const [i, setI] = useState(0)
  const [secili, setSecili] = useState<string | null>(null)
  const [dogru, setDogru] = useState(0)
  const [anahtarlar, setAnahtarlar] = useState<(string | null)[]>([])
  const [saniye, setSaniye] = useState(0)
  const [kaydedildi, setKaydedildi] = useState<'yok' | 'evet' | 'hata'>('yok')
  const [paylasildi, setPaylasildi] = useState(false)
  const sayacRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => () => { if (sayacRef.current) clearInterval(sayacRef.current) }, [])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setGirisYapti(!!data.user))
  }, [])

  const basla = () => {
    setDurum('soru'); setI(0); setDogru(0); setAnahtarlar([]); setSecili(null); setSaniye(0)
    sayacRef.current = setInterval(() => setSaniye(s => s + 1), 1000)
    olay('quiz_start', { quiz_slug: quiz.slug, quiz_type: quiz.type, quiz_lang: quiz.lang ?? 'tr' })

    // Çözülme sayacı. Eskiden sayfa render'ında artıyordu ama quizzes tablosuna
    // yazma yetkisi sadece adminde olduğu için gerçek ziyaretçilerde hiç
    // çalışmıyordu. Artık servis anahtarlı API rotası artırıyor.
    // Sayaç kritik değil, hata olursa test akışı etkilenmesin.
    fetch('/api/test-cozuldu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: quiz.slug }),
    }).catch(() => {})
  }

  const soru = sorular[i]
  const secenekler = soru ? [...soru.quiz_options].sort((a, b) => a.position - b.position) : []

  // Bilgi testinde seçim anında doğru/yanlış gösterildiği için cevap kilitlenir.
  // Kişilik testinde doğru cevap yok: "Sonraki"ye basana kadar seçim değiştirilebilir,
  // cevap ancak ilerlerken kaydedilir.
  const cevapla = (optId: string) => {
    if (bilgi) {
      if (secili) return
      setSecili(optId)
      if (secenekler.find(x => x.id === optId)?.is_correct) setDogru(d => d + 1)
      return
    }
    setSecili(optId)
  }

  const ilerle = async () => {
    let guncelAnahtarlar = anahtarlar
    if (!bilgi) {
      const o = secenekler.find(x => x.id === secili)
      guncelAnahtarlar = [...anahtarlar, o?.outcome_key ?? null]
      setAnahtarlar(guncelAnahtarlar)
    }
    if (i + 1 < sorular.length) { setI(i + 1); setSecili(null); return }
    if (sayacRef.current) clearInterval(sayacRef.current)
    setDurum('sonuc')
    const son = bilgi ? bilgiSonucu(quiz.quiz_outcomes, dogru) : kisilikSonucu(quiz.quiz_outcomes, guncelAnahtarlar)
    olay('quiz_complete', { quiz_slug: quiz.slug, quiz_type: quiz.type, quiz_lang: quiz.lang ?? 'tr', result: son?.title ?? null, correct: bilgi ? dogru : null, duration_sec: saniye })
    await kaydet(guncelAnahtarlar)
  }

  const kaydet = async (guncelAnahtarlar: (string | null)[]) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const sonuc = bilgi ? bilgiSonucu(quiz.quiz_outcomes, dogru) : kisilikSonucu(quiz.quiz_outcomes, guncelAnahtarlar)
    const { error } = await supabase.from('quiz_attempts').insert({
      quiz_id: quiz.id,
      user_id: user.id,
      correct_count: bilgi ? dogru : 0,
      total: sorular.length,
      score: bilgi ? puanHesapla(dogru, sorular.length, saniye) : 0,
      duration_sec: saniye,
      outcome_key: sonuc?.key ?? null,
    })
    setKaydedildi(error ? 'hata' : 'evet')
  }

  // Paylaşma: cihaz destekliyorsa sistem paylaşım penceresi, yoksa panoya kopyala
  const paylas = async () => {
    olay('share', { method: typeof navigator !== 'undefined' && 'share' in navigator ? 'native' : 'clipboard', content_type: 'quiz', item_id: quiz.slug })
    // Sonuç sayfası bağlantısı: önizlemede "Ben X çıktım" kartı görünsün (bkz. lib/sonucPaylasim.tsx)
    const adres = sonuc?.id
      ? `${window.location.origin}${dil === 'en' ? `/en/quiz/${quiz.slug}/result/${sonuc.id}` : `/test/${quiz.slug}/sonuc/${sonuc.id}`}`
      : window.location.href
    const baslik = bilgi
      ? t.paylasBilgi(quiz.title, dogru, sorular.length)
      : t.paylasKisilik(quiz.title, sonuc?.title ?? '')
    try {
      if (navigator.share) {
        await navigator.share({ title: quiz.title, text: baslik, url: adres })
        return
      }
      await navigator.clipboard.writeText(`${baslik} ${adres}`)
      setPaylasildi(true)
      setTimeout(() => setPaylasildi(false), 2500)
    } catch {
      // Kullanıcı paylaşımı iptal ettiyse sessiz geç
    }
  }

  const sonuc: QuizOutcome | null = bilgi
    ? bilgiSonucu(quiz.quiz_outcomes, dogru)
    : kisilikSonucu(quiz.quiz_outcomes, anahtarlar)
  const renk = sonuc?.color || VARSAYILAN_RENK
  const puan = puanHesapla(dogru, sorular.length, saniye)

  const kart: React.CSSProperties = {
    background: '#fff', border: '1px solid var(--border)', borderRadius: 14,
  }
  const anaBtn: React.CSSProperties = {
    background: 'var(--terra)', color: '#fff', border: 'none', borderRadius: 10,
    padding: '0.85rem 1.8rem', fontSize: '0.95rem', cursor: 'pointer', fontFamily: 'inherit',
  }

  if (sorular.length === 0) {
    return <p style={{ color: 'var(--muted)' }}>{t.soruYok}</p>
  }

  /* ---------- GİRİŞ ---------- */
  if (durum === 'giris') return (
    <div style={{ ...kart, overflow: 'hidden' }}>
      <div style={{
        height: 200, background: `linear-gradient(135deg, ${renk}, #806040)`,
        backgroundImage: quiz.cover_url ? `url(${quiz.cover_url})` : undefined,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} />
      <div style={{ padding: '1.8rem' }}>
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: '0.7rem' }}>
          {bilgi ? t.bilgiTesti : t.kisilikTesti}
        </div>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(1.5rem, 4vw, 2.1rem)', fontWeight: 400, lineHeight: 1.25, marginBottom: '0.8rem' }}>
          {quiz.title}
        </h1>
        {quiz.description && (
          <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1.2rem' }}>
            {quiz.description}
          </p>
        )}
        <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <span>{sorular.length} {t.soru}</span><span>·</span>
          <span>{Math.max(1, Math.round(sorular.length * 0.4))} {t.dk}</span><span>·</span>
          <span>{quiz.play_count.toLocaleString(sayiYerel(dil))} {t.kisiCozdu}</span>
        </div>
        <button onClick={basla} style={anaBtn}>{t.testeBasla}</button>
        {tr && girisYapti === false && (
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '1rem' }}>
            Puanının kaydedilmesi ve sıralamaya girmek için{' '}
            <Link href="/giris" style={{ color: 'var(--terra)' }}>giriş yap</Link>.
          </div>
        )}
      </div>
    </div>
  )

  /* ---------- SORU ---------- */
  if (durum === 'soru') return (
    <div>
      <div style={{ height: 5, background: 'var(--border)', borderRadius: 5, marginBottom: '1.5rem' }}>
        <div style={{ height: '100%', width: `${(i / sorular.length) * 100}%`, background: 'var(--terra)', borderRadius: 5, transition: 'width .3s' }} />
      </div>

      <div style={{ ...kart, padding: '1.6rem' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.7rem' }}>
          {t.soruSayaci} {i + 1} / {sorular.length}
        </div>

        {soru.image_url && (
          <div style={{
            height: 200, borderRadius: 10, marginBottom: '1rem',
            background: `#eee url(${soru.image_url}) center/cover no-repeat`,
          }} />
        )}

        <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 400, lineHeight: 1.4, marginBottom: soru.hint ? '0.4rem' : '1.2rem' }}>
          {soru.text}
        </h2>
        {soru.hint && (
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontStyle: 'italic', marginBottom: '1.2rem' }}>
            {soru.hint}
          </div>
        )}

        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {secenekler.map((o, idx) => {
            let bg = '#faf8f4', bd = 'var(--border)', tc = 'var(--text)', op = 1
            if (secili && bilgi) {
              if (o.is_correct) { bg = '#eaf1ea'; bd = '#4f7a52'; tc = '#33562f' }
              else if (o.id === secili) { bg = '#fbecec'; bd = '#b03030'; tc = '#8c2222' }
              else op = 0.5
            } else if (secili && !bilgi) {
              // Seçilmeyenler soluklaşmasın: kişilik testinde fikir değiştirilebiliyor
              if (o.id === secili) { bg = '#faf0e6'; bd = 'var(--terra)' }
            }
            return (
              <button
                key={o.id}
                onClick={() => cevapla(o.id)}
                disabled={bilgi && !!secili}
                style={{
                  textAlign: 'left', padding: '0.9rem 1rem', borderRadius: 10,
                  background: bg, border: `1px solid ${bd}`, color: tc, opacity: op,
                  fontSize: '0.95rem', fontFamily: 'inherit',
                  cursor: bilgi && secili ? 'default' : 'pointer', transition: 'all .15s',
                }}
              >
                <span style={{ display: 'inline-block', width: 24, color: 'var(--muted)' }}>
                  {String.fromCharCode(65 + idx)}
                </span>
                {o.text}
              </button>
            )
          })}
        </div>

        {secili && (
          <div style={{ marginTop: '1.2rem' }}>
            {bilgi && soru.explanation && (
              <div style={{
                padding: '0.9rem 1rem', borderRadius: 10, fontSize: '0.88rem', lineHeight: 1.65,
                marginBottom: '1rem',
                background: secenekler.find(x => x.id === secili)?.is_correct ? '#eaf1ea' : '#fbecec',
                color: secenekler.find(x => x.id === secili)?.is_correct ? '#33562f' : '#8c2222',
              }}>
                {soru.explanation}
              </div>
            )}
            <button onClick={ilerle} style={anaBtn}>
              {i + 1 < sorular.length ? t.sonrakiSoru : t.sonucuGor}
            </button>
          </div>
        )}
      </div>
    </div>
  )

  /* ---------- SONUÇ ---------- */
  return (
    <div style={{ ...kart, padding: '2rem', textAlign: 'center' }}>
      {bilgi ? (
        <div style={{
          width: 96, height: 96, margin: '0 auto 1rem', borderRadius: '50%', background: renk,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.9rem',
        }}>
          {dogru}/{sorular.length}
        </div>
      ) : sonuc?.image_url ? (
        <div style={{
          width: 130, height: 130, margin: '0 auto 1rem', borderRadius: '50%',
          background: `#eee url(${sonuc.image_url}) center/cover no-repeat`,
        }} />
      ) : null}

      <div style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: renk, marginBottom: '0.5rem' }}>
        {t.sonucun}
      </div>
      <h2 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.7rem', fontWeight: 400, marginBottom: '0.7rem' }}>
        {sonuc?.title ?? (bilgi ? `${dogru}/${sorular.length} ${t.dogruKisa}` : t.sonuc)}
      </h2>
      {sonuc?.description && (
        <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.7, maxWidth: 460, margin: '0 auto 1.5rem' }}>
          {sonuc.description}
        </p>
      )}

      {bilgi && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.7rem', maxWidth: 380, margin: '0 auto 1.5rem' }}>
          {[[t.puan, puan], [t.sure, `${saniye} ${t.sn}`], [t.dogru, t.yuzde(Math.round(dogru / sorular.length * 100))]].map(([k, v]) => (
            <div key={k as string} style={{ background: 'var(--cream, #f5f0e8)', borderRadius: 10, padding: '0.8rem 0.4rem' }}>
              <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.25rem' }}>{v}</div>
              <div style={{ fontSize: '0.62rem', color: 'var(--muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 2 }}>{k}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button onClick={paylas} style={anaBtn}>
          {paylasildi ? t.kopyalandi : t.paylas}
        </button>
        <button onClick={basla} style={{ ...anaBtn, background: '#fff', color: 'var(--text)', border: '1px solid var(--border)' }}>
          {t.tekrarDene}
        </button>
        {tr && bilgi && (
          <Link href="/testler/siralama" style={{ ...anaBtn, background: '#fff', color: 'var(--text)', border: '1px solid var(--border)', textDecoration: 'none', display: 'inline-block' }}>
            Şampiyonluk tablosu
          </Link>
        )}
        <Link href={testListeYolu(dil)} style={{ ...anaBtn, background: '#fff', color: 'var(--text)', border: '1px solid var(--border)', textDecoration: 'none', display: 'inline-block' }}>
          {t.baskaTest}
        </Link>
      </div>

      {/* Sıradaki test: sonucu gören okuru benzer bir teste geçir */}
      {siradaki && (
        <Link href={testYolu(siradaki.slug, dil)} onClick={() => olay('next_quiz_click', { from: quiz.slug, to: siradaki.slug })} style={{
          display: 'block', marginTop: '1.4rem', padding: '1rem 1.2rem', borderRadius: 12,
          background: 'var(--terra)', color: '#fff', textDecoration: 'none', textAlign: 'left',
        }}>
          <span style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.85 }}>
            {dil === 'en' ? 'Next quiz' : 'Sıradaki test'}
          </span>
          <span style={{ display: 'block', fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.15rem', marginTop: 2 }}>
            {siradaki.title} →
          </span>
        </Link>
      )}

      {/* Kişilik testinden astroloji araçlarına köprü: test trafiğini tema kartına taşı */}
      {!bilgi && (
        <Link href={dil === 'en' ? '/en/tarot-birth-card' : '/tema-karti'} onClick={() => olay('arac_click', { from: quiz.slug, to: 'tema_karti' })} style={{
          display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.8rem', padding: '0.9rem 1.2rem', borderRadius: 12,
          background: '#fff', border: '1px solid var(--border)', color: 'var(--text)', textDecoration: 'none', textAlign: 'left',
        }}>
          <span aria-hidden style={{ fontSize: '1.4rem', color: 'var(--terra)' }}>✦</span>
          <span>
            <span style={{ display: 'block', fontSize: '0.95rem', fontWeight: 500 }}>{dil === 'en' ? 'What is your tarot birth card?' : 'Tema kartın ne?'}</span>
            <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{dil === 'en' ? 'Find it from your date of birth in seconds →' : 'Doğum tarihinden tarottaki kartını bul →'}</span>
          </span>
        </Link>
      )}

      {tr && <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '1.2rem' }}>
        {girisYapti === false
          ? bilgi
            ? <>Puanın kaydedilmedi. <Link href="/giris" style={{ color: 'var(--terra)' }}>Giriş yap</Link>, sıralamaya gir.</>
            : <>Sonucun kaydedilmedi. <Link href="/giris" style={{ color: 'var(--terra)' }}>Giriş yap</Link>, profilinde biriksin.</>
          : kaydedildi === 'evet' ? (bilgi ? 'Puanın profiline işlendi.' : 'Sonucun profiline işlendi.')
          : kaydedildi === 'hata' ? 'Kaydedilemedi.'
          : 'Kaydediliyor…'}
      </div>}

      {/* Sonuç reklamı: paylaş ve sıradaki test düğmelerinin altında, onları itmesin */}
      <AdBanner slot={REKLAM_SLOT.testSonucu} dil={dil === 'en' ? 'en' : 'tr'} minHeight={250} style={{ marginTop: '2.2rem' }} />
    </div>
  )
}
