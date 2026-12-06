import type { Metadata } from 'next'
import Link from 'next/link'
import { KARTLAR } from '@/lib/temaKarti'
import TemaKartiHesaplayici from '@/components/TemaKartiHesaplayici'
import JsonLd from '@/components/JsonLd'
import { sayfaMetadata, kirintiSemasi } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Tema Kartı Hesaplama: Tema Kartım Nedir, Nasıl Bulunur?',
    aciklama: 'Tema kartı hesaplama: doğum tarihini gir, kişisel tema kartını ya da iki doğum tarihiyle ilişki tema kartını bul. Tema kartı nasıl hesaplanır, 22 tarot kartının anlamı.',
    yol: '/tema-karti',
    dilAlternatifleri: { tr: '/tema-karti', en: '/en/tarot-birth-card' },
  })
}

const SSS: [string, string][] = [
  ['Tema kartı nasıl hesaplanır?', 'Doğum tarihindeki bütün rakamları tek tek topla. Sonuç 22\'den büyükse rakamlarını yeniden topla. Çıkan sayı 0 ile 21 arasındaki Büyük Arkana kartlarından birine karşılık gelir. Örneğin 15.03.1989: 1+5+0+3+1+9+8+9 = 36, 3+6 = 9, yani Ermiş.'],
  ['İlişki tema kartı nasıl bulunur?', 'İki kişinin doğum tarihlerindeki bütün rakamları birlikte topla, sonuç 22\'den büyükse rakamlarını yeniden topla. Örneğin 14.02.1995 ve 03.09.1993: 31 + 34 = 65, 6+5 = 11, yani Adalet.'],
  ['Tema kartı 22 çıkarsa hangi kart?', 'Büyük Arkana\'da 22 numaralı kart yoktur. Toplam tam 22 çıkarsa kart 0 numaralı Joker sayılır.'],
  ['Tema kartı ile doğum kartı aynı şey mi?', 'Kişisel tema kartı, tarotta doğum kartı ya da kişilik kartı denen hesapla aynıdır. Türkçede "tema kartı" adı en çok iki kişinin doğum tarihleriyle yapılan ilişki hesabı için kullanılıyor.'],
  ['Neden farklı sitelerde farklı tema kartı çıkıyor?', 'Tek bir resmî formül yok. Bazı siteler rakamları tek tek, bazıları gün, ay ve yılı ayrı sayılar olarak toplar; bu da 10 ile 21 arasındaki kartlarda farklı sonuç verebilir. Bazı destelerde 8 ve 11 numaralı kartların yeri de farklıdır. Bu sayfa en yaygın yöntemi (bütün rakamlar) ve Rider-Waite sırasını kullanıyor.'],
  ['İlişkimizin tema kartı kötü bir kart çıktı, ne yapmalıyız?', 'Hiçbir şey. Tema kartı bir kehanet değil, ilişkinin üzerinde düşünülecek temasını gösteren sembolik bir başlık. Ölüm ya da Yıkılan Kule gibi kartlar bile çoğunlukla dönüşüm ve yenilenme anlamına gelir.'],
]

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 500, margin: '2.5rem 0 0.8rem' }
const p: React.CSSProperties = { fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 0.9rem' }

export default function TemaKartiSayfasi() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <JsonLd veri={kirintiSemasi([{ ad: 'Ana sayfa', yol: '/' }, { ad: 'Tema kartı', yol: '/tema-karti' }])} />
      <JsonLd veri={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SSS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
      <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>tarot</p>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 2.8rem)', fontWeight: 400, margin: '0 0 1rem' }}>Tema Kartı Hesaplama</h1>
      <p style={p}>Tema kartın ne? Doğum tarihini gir, 22 Büyük Arkana kartından hangisinin senin kartın olduğunu gör. İki doğum tarihiyle ilişkinizin tema kartını da bulabilirsin. Hesabın nasıl yapıldığını aşağıda adım adım anlattık.</p>

      <TemaKartiHesaplayici />

      <h2 style={h2}>Tema kartı nedir?</h2>
      <p style={p}>Tema kartı, tarot ile numerolojiyi birleştiren bir yöntem. Doğum tarihindeki rakamlar toplanır ve sonuç, 0’dan 21’e numaralanmış 22 Büyük Arkana kartından birine denk getirilir. Çıkan kart, kişinin ya da ilişkinin ana teması olarak yorumlanır. Aynı hesap tarot kitaplarında “doğum kartı” (birth card) adıyla geçer; yöntemi yaygınlaştıran isim, 1980’lerdeki kitaplarıyla Amerikalı tarot yazarı Mary K. Greer.</p>
      <p style={p}>İki türü var. <strong>Kişisel tema kartı</strong> tek bir doğum tarihinden çıkar ve hayat boyu taşıdığın ana arketipi anlatır. <strong>İlişki tema kartı</strong> ise iki kişinin doğum tarihlerinden çıkar ve aranızdaki bağın temasını anlatır. Sosyal medyada en çok paylaşılan hâli bu ikincisi.</p>

      <h2 style={h2}>Tema kartı nasıl hesaplanır?</h2>
      <p style={p}><strong>Kişisel tema kartı:</strong> Doğum tarihini rakamlarına ayır ve hepsini topla. 15 Mart 1989 için: 1 + 5 + 0 + 3 + 1 + 9 + 8 + 9 = 36. Sonuç 22’den büyük olduğu için rakamlarını yeniden topla: 3 + 6 = 9. Dokuzuncu kart <Link href="/tema-karti/9-ermis" style={{ color: 'var(--terra)' }}>Ermiş</Link>.</p>
      <p style={p}><strong>İlişki tema kartı:</strong> İki doğum tarihinin bütün rakamlarını birlikte topla. 14.02.1995 ve 03.09.1993 için: (1+4+0+2+1+9+9+5) + (0+3+0+9+1+9+9+3) = 31 + 34 = 65. 6 + 5 = 11, yani <Link href="/tema-karti/11-adalet" style={{ color: 'var(--terra)' }}>Adalet</Link>.</p>
      <p style={p}>Toplam 10 ile 22 arasında çıkarsa daha fazla toplama yapılmaz; o sayının kartı alınır. Tam 22 çıkarsa kart 0 numaralı <Link href="/tema-karti/0-joker" style={{ color: 'var(--terra)' }}>Joker</Link> olur.</p>

      <h2 style={h2}>22 tema kartı ve anlamları</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.6rem' }}>
        {KARTLAR.map(k => (
          <Link key={k.slug} href={`/tema-karti/${k.slug}`} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '0.8rem 1rem', textDecoration: 'none', color: 'var(--text)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--terra)', letterSpacing: '0.1em' }}>TEMA KARTI {k.no}</span>
            <strong style={{ display: 'block', fontWeight: 500, marginTop: 2 }}>{k.ad}</strong>
            <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>{k.anahtar.slice(0, 2).join(', ')}</span>
          </Link>
        ))}
      </div>

      <h2 style={h2}>Sık sorulanlar</h2>
      {SSS.map(([q, a]) => (
        <div key={q} style={{ marginBottom: '1.1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 0.3rem' }}>{q}</h3>
          <p style={{ ...p, margin: 0 }}>{a}</p>
        </div>
      ))}

      <h2 style={h2}>Başka neler var?</h2>
      <p style={p}>
        Burcunuzla da bakmak istersen <Link href="/burc-uyumu" style={{ color: 'var(--terra)' }}>burç uyumu hesaplamayı</Link>, isimlerinizle bakmak istersen <Link href="/isim-uyumu" style={{ color: 'var(--terra)' }}>isim uyumunu</Link> dene. Yeni yılın teması için <Link href="/yil-karti" style={{ color: 'var(--terra)' }}>2027 yıl kartını</Link>, numerolojide sayın için <Link href="/yasam-yolu-sayisi" style={{ color: 'var(--terra)' }}>yaşam yolu sayısını</Link>, sık gördüğün sayılar için <Link href="/melek-sayilari" style={{ color: 'var(--terra)' }}>melek sayılarını</Link> da inceleyebilirsin. Diğer <Link href="/testler/kisilik-testleri" style={{ color: 'var(--terra)' }}>kişilik testlerimiz</Link> de seni bekliyor.
      </p>
      <p style={{ ...p, fontSize: '0.8rem' }}>Tema kartı yorumları tarotun sembolik geleneğine dayanır ve eğlence amaçlıdır; kişisel kararlar için bir kehanet değildir. Kart görselleri: Pamela Colman Smith, Rider-Waite destesi (1909), kamu malı, Wikimedia Commons.</p>
    </div>
  )
}
