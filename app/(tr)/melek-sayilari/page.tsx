import type { Metadata } from 'next'
import Link from 'next/link'
import { MELEK_SAYILARI } from '@/lib/melekSayilari'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Melek Sayıları ve Anlamları: 111, 222, 333, 1111 Ne Demek?',
    aciklama: 'Melek sayıları ve anlamları: saatte, plakada sık gördüğün 111, 222, 333, 444, 555, 777, 1111 gibi tekrar eden sayılar ne demek? Aşk, iş ve genel anlamları.',
    yol: '/melek-sayilari',
    dilAlternatifleri: { tr: '/melek-sayilari', en: '/en/angel-numbers' },
  })
}

const SSS: [string, string][] = [
  ['Melek sayıları nedir?', 'Saatte, plakada, fişte ya da telefonda sık sık karşına çıkan 111, 222, 1111 gibi tekrar eden sayılara verilen ad. Bu sayıların bir mesaj taşıdığına inanılır; yorumlar numerolojideki temel sayı anlamlarına dayanır.'],
  ['Melek sayıları nereden çıktı?', 'Kavram 2000\'li yıllarda Amerikalı yazar Doreen Virtue\'nun kitaplarıyla yaygınlaştı, sosyal medyayla da dünya çapında popüler oldu. Kökleri, sayılara anlam yükleyen çok daha eski numeroloji geleneğine dayanır.'],
  ['11:11 görmek ne demek?', '11:11 en popüler melek sayısıdır ve genellikle bir fırsat kapısı, güçlü niyetler ve dilek zamanı olarak yorumlanır. Birçok kişi saatte 11:11\'i gördüğünde dilek tutar.'],
  ['Melek sayıları gerçek mi?', 'Melek sayılarının bilimsel bir dayanağı yoktur. Bir sayıyı sık görmek çoğu zaman o sayıya dikkat etmeye başlamamızdan kaynaklanır. Yorumlar sembolik ve eğlence amaçlıdır; düşünmek için bir başlangıç noktası olarak kullanılabilir.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }
const a: React.CSSProperties = { color: 'var(--terra)' }

export default function MelekSayilariSayfasi() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Melek sayıları', yol: '/melek-sayilari' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>numeroloji</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Melek Sayıları ve Anlamları</h1>
      <p style={p}>Saate baktığında hep 11:11, plakalarda 222, fişlerde 333 mü görüyorsun? Bu tekrar eden sayılara &ldquo;melek sayıları&rdquo; deniyor. Hangisini sık görüyorsan seç, aşk, iş ve genel anlamını oku.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.6rem', marginTop: '1.5rem' }}>
        {MELEK_SAYILARI.map(m => (
          <Link key={m.sayi} href={`/melek-sayilari/${m.sayi}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.9rem 1rem', textDecoration: 'none', color: 'var(--text)', textAlign: 'center' }}>
            <span style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--terra)' }}>{m.sayi}</span>
            <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--muted)', marginTop: 4 }}>{m.baslik}</span>
          </Link>
        ))}
      </div>

      <h2 style={h2}>Melek sayıları nasıl yorumlanır?</h2>
      <p style={p}>Melek sayılarının yorumu, numerolojideki temel sayı anlamlarına dayanır: 1 başlangıç ve irade, 2 uyum ve ortaklık, 3 yaratıcılık, 4 düzen ve emek, 5 değişim, 6 sevgi ve denge, 7 bilgelik, 8 bolluk, 9 tamamlanma. Bir sayı tekrar ettiğinde bu anlamın güçlendiği düşünülür. 0 ise sonsuzluk ve potansiyeli temsil eder.</p>
      <p style={p}>Bir sayıyı gördüğünde o an ne düşündüğüne, ne hissettiğine dikkat etmek önerilir. Ama unutma: bir sayıyı fark etmeye başladığında onu daha sık görürsün. Melek sayılarını bir kehanet değil, durup düşünmek için küçük bir hatırlatma olarak kullanmak en sağlıklısı.</p>

      <h2 style={h2}>Sık sorulanlar</h2>
      {SSS.map(([q, c]) => (
        <div key={q} style={{ marginBottom: '1.1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{c}</p>
        </div>
      ))}

      <h2 style={h2}>Başka neler var?</h2>
      <p style={p}>Doğum tarihinden çıkan sayın için <Link href="/yasam-yolu-sayisi" style={a}>yaşam yolu sayısı</Link>, tarottaki kartın için <Link href="/tema-karti" style={a}>tema kartı</Link>, yeni yılın teması için <Link href="/yil-karti" style={a}>2027 yıl kartı</Link>.</p>
    </div>
  )
}
