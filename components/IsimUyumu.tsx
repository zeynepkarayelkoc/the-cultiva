'use client'
import { useState } from 'react'
import { olay } from '@/lib/olcum'

/*
  İsim uyumu hesaplayıcı. Eğlence amaçlı: iki ismin harflerinden sabit bir puan
  üretiyor. Aynı iki isim her zaman aynı sonucu verir, sıra fark etmez
  (Ali-Ayşe ile Ayşe-Ali aynı), böylece paylaşılan sonuç tekrar denendiğinde değişmez.
*/

function sade(s: string) {
  return s.toLocaleLowerCase('tr').trim().replace(/\s+/g, ' ')
}

function puanla(x: string, y: string) {
  const [a, b] = [sade(x), sade(y)].sort()
  let h = 2166136261
  for (const c of `${a}♥${b}`) { h ^= c.codePointAt(0)!; h = Math.imul(h, 16777619) >>> 0 }
  // Ortak harfler biraz artırsın: "isimlerin harfleri" mantığı gerçekten bir şey yapsın
  const ortak = new Set([...a.replace(/ /g, '')].filter(c => b.includes(c))).size
  return Math.min(99, 35 + (h % 56) + Math.min(ortak, 8))
}

function yorumEn(p: number) {
  if (p >= 90) return ['Soulmate level', 'Your names were practically written for each other. A match this high does not come along every day; take a screenshot before you close the page.']
  if (p >= 75) return ['Very compatible', 'There is a strong pull between you. You complement each other and genuinely enjoy each other\'s company.']
  if (p >= 60) return ['Compatible', 'A solid foundation. Small differences keep things from getting boring; with a little effort this goes a long way.']
  if (p >= 45) return ['Takes some work', 'It may take time to get to know each other. Then again, many great love stories start with "we did not get along at first".']
  return ['Opposites', 'Your names do not seem to get along. Luckily, relationships are run by people, not names.']
}

function yorum(p: number) {
  if (p >= 90) return ['Ruh eşi seviyesi', 'İsimleriniz adeta birbiri için yazılmış. Bu kadar yüksek bir uyum her gün çıkmıyor; ekran görüntüsünü almadan sayfayı kapatma.']
  if (p >= 75) return ['Çok uyumlu', 'Aranızda güçlü bir çekim var. Birbirinizi tamamlayan, birlikte vakit geçirmekten keyif alan bir ikilisiniz.']
  if (p >= 60) return ['Uyumlu', 'Sağlam bir temel var. Küçük farklılıklar ilişkiyi sıkıcı olmaktan kurtarıyor; biraz emekle çok iyi gider.']
  if (p >= 45) return ['Emek ister', 'Birbirinizi tanımanız biraz zaman alabilir. Ama en güzel hikâyelerin çoğu da "ilk başta hiç anlaşamıyorduk" diye başlar.']
  return ['Zıt kutuplar', 'İsimleriniz pek anlaşamıyor gibi. Neyse ki ilişkileri isimler değil insanlar yürütür.']
}

export default function IsimUyumu({ dil = 'tr' }: { dil?: 'tr' | 'en' }) {
  const en = dil === 'en'
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [sonuc, setSonuc] = useState<{ p: number; a: string; b: string } | null>(null)
  const [kopya, setKopya] = useState(false)

  const hesapla = (e: React.FormEvent) => {
    e.preventDefault()
    if (!a.trim() || !b.trim()) return
    const p = puanla(a, b)
    setSonuc({ p, a: a.trim(), b: b.trim() })
    olay('isim_uyumu', { puan: p, lang: dil })
  }

  const paylas = async () => {
    if (!sonuc) return
    const metin = en
      ? `${sonuc.a} ♥ ${sonuc.b}: our name compatibility is ${sonuc.p}%! Try yours: https://www.thecultiva.com/en/name-compatibility`
      : `${sonuc.a} ♥ ${sonuc.b}: isim uyumumuz %${sonuc.p} çıktı! Sen de dene: https://www.thecultiva.com/isim-uyumu`
    try {
      if (navigator.share) { await navigator.share({ text: metin }); return }
      await navigator.clipboard.writeText(metin); setKopya(true); setTimeout(() => setKopya(false), 2500)
    } catch { /* iptal */ }
  }

  const inp: React.CSSProperties = { flex: 1, minWidth: 140, padding: '0.85rem 1rem', borderRadius: 12, border: '1px solid var(--border)', background: 'white', fontSize: '0.95rem', fontFamily: 'inherit' }
  return (
    <div>
      <form onSubmit={hesapla} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.4rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem', alignItems: 'center' }}>
        <input aria-label={en ? 'Your name' : 'Senin adın'} placeholder={en ? 'your name' : 'senin adın'} value={a} onChange={e => setA(e.target.value)} maxLength={40} style={inp} />
        <span style={{ color: 'var(--terra)', fontSize: '1.2rem' }}>♥</span>
        <input aria-label={en ? 'Their name' : 'Onun adı'} placeholder={en ? 'their name' : 'onun adı'} value={b} onChange={e => setB(e.target.value)} maxLength={40} style={inp} />
        <button type="submit" style={{ flexBasis: '100%', padding: '0.9rem', borderRadius: 50, border: 'none', background: 'var(--text)', color: 'var(--bg)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
          {en ? 'calculate' : 'uyumu hesapla'}
        </button>
      </form>

      {sonuc && (() => { const [baslik, metin] = (en ? yorumEn : yorum)(sonuc.p); return (
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.6rem', marginTop: '1rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: 0 }}>{sonuc.a} ♥ {sonuc.b}</p>
          <div style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '3.2rem', lineHeight: 1.1, margin: '0.4rem 0' }}>{en ? `${sonuc.p}%` : `%${sonuc.p}`}</div>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.8rem' }}>{baslik}</p>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--muted)', maxWidth: 460, margin: '0 auto 1.2rem' }}>{metin}</p>
          <button type="button" onClick={paylas} style={{ padding: '0.75rem 1.6rem', borderRadius: 50, border: '1px solid var(--border)', background: 'white', fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>
            {kopya ? (en ? 'copied' : 'kopyalandı') : (en ? 'share your result' : 'sonucu paylaş')}
          </button>
        </div>
      ) })()}
    </div>
  )
}
