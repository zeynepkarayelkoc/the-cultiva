import type { Metadata } from 'next'
import Link from 'next/link'
import IsimUyumu from '@/components/IsimUyumu'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

/* Keyword Planner (Türkiye): isim uyumu, isim uyumu testi (+%900), isim uyumu hesaplama, aşk uyumu hesaplama 100-1K ve 1K-10K. */
export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'İsim Uyumu Hesaplama: Aşk Uyumu Testi',
    aciklama: 'İsim uyumu hesaplama: iki ismi yaz, aşk uyumunuzu yüzde olarak gör ve sonucu paylaş. Ücretsiz, eğlence amaçlı isim uyumu testi.',
    yol: '/isim-uyumu',
    dilAlternatifleri: { tr: '/isim-uyumu', en: '/en/name-compatibility' },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.35rem', fontWeight: 500, margin: '2.5rem 0 0.7rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default function IsimUyumuSayfasi() {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'İsim uyumu', yol: '/isim-uyumu' }])} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>aşk testi</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>İsim Uyumu Hesaplama</h1>
      <p style={p}>Kendi adını ve onun adını yaz, isim uyumunuzu yüzde olarak gör. Sonucu sevgilinle ya da arkadaşlarınla paylaş; kim daha uyumlu çıkacak?</p>

      <IsimUyumu />

      <h2 style={h2}>İsim uyumu nasıl hesaplanıyor?</h2>
      <p style={p}>Hesaplama iki ismin harflerinden yapılıyor: isimler küçük harfe çevrilip birleştiriliyor, bu birleşimden sabit bir sayı üretiliyor ve ortak harfler puanı biraz yükseltiyor. Bu yüzden aynı iki isim her zaman aynı sonucu verir ve isimleri hangi sırayla yazdığın fark etmez.</p>
      <p style={p}>Elbette bu bir eğlence testi; bilimsel bir dayanağı yok. Gerçek uyumu iki insanın birbirini dinlemesi, güvenmesi ve birlikte gülebilmesi belirler. Yine de sonucu paylaşmak güzel bir sohbet başlatır.</p>

      <h2 style={h2}>Sık sorulanlar</h2>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, margin: '0 0 0.3rem' }}>Soyadını da yazmalı mıyım?</h3>
      <p style={p}>İstersen yazabilirsin; boşluklar korunur ve sonuç değişir. Çoğu kişi yalnızca ilk adla deniyor.</p>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, margin: '0 0 0.3rem' }}>Yazdığım isimler kaydediliyor mu?</h3>
      <p style={p}>Hayır. Hesaplama tamamen tarayıcında yapılıyor; isimler hiçbir yere gönderilmiyor ve saklanmıyor.</p>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, margin: '0 0 0.3rem' }}>Neden her denediğimde aynı sonuç çıkıyor?</h3>
      <p style={p}>Çünkü sonuç rastgele değil, isimlerden hesaplanıyor. Böylece paylaştığın sonucu arkadaşın denediğinde de aynısını görür.</p>

      <h2 style={h2}>Burç uyumunuza da bakın</h2>
      <p style={p}>
        Astrolojiye göre ne kadar uyumlu olduğunuzu merak ediyorsan <Link href="/burc-uyumu" style={{ color: 'var(--terra)' }}>burç uyumu hesaplamayı</Link>, iki doğum tarihiyle ilişkinizin tarot kartını görmek istersen <Link href="/tema-karti" style={{ color: 'var(--terra)' }}>tema kartı hesaplamayı</Link> dene.
        İlişkide neye ihtiyaç duyduğunu öğrenmek için <Link href="/test/ruh-esi-testi-ruh-esin-nasil-biri" style={{ color: 'var(--terra)' }}>ruh eşi testi</Link> de var.
      </p>
    </div>
  )
}
