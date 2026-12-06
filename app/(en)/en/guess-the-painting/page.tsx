import type { Metadata } from 'next'
import Link from 'next/link'
import GununTablosu from '@/components/GununTablosu'
import { sayfaMetadata } from '@/lib/seo'

// İçerik koddan geliyor (veritabanı yok), yalnızca deploy'da değişir: süreyle
// yeniden üretilmez, Vercel ISR yazma kotası harcanmaz (PROJE.md, Önbellekleme).
export const revalidate = false

/*
  Günün Tablosu'nun İngilizce sürümü. Aynı tablo, aynı gün numarası (#n),
  aynı tarayıcı durumu. Hedef sorgular: "guess the painting", "daily art game",
  "art wordle", "guess the artwork".
*/
export async function generateMetadata(): Promise<Metadata> {
  return sayfaMetadata({
    baslik: 'Guess the Painting: Daily Art Game',
    aciklama: 'A daily art game like Wordle for paintings. See a close-up detail of a famous painting and guess it in six tries. New painting every day, free, no sign-up.',
    yol: '/en/guess-the-painting',
    gorsel: '/og/guess-the-painting',
    dil: 'en',
    dilAlternatifleri: { tr: '/gunun-tablosu', en: '/en/guess-the-painting', 'x-default': '/en/guess-the-painting' },
  })
}

const h2: React.CSSProperties = { fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 500, color: 'var(--text)' }

export default function Page() {
  return (
    <div lang="en" style={{ maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--terra)', margin: '0 0 0.6rem' }}>daily art game</p>
        <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 400, margin: '0 0 0.6rem' }}>Guess the Painting</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
          Which famous painting is this detail from? You have six guesses, and every wrong one zooms the picture out a little.
        </p>
      </header>

      <GununTablosu dil="en" />

      <section style={{ marginTop: '3.5rem', fontSize: '0.92rem', lineHeight: 1.8, color: 'var(--muted)' }}>
        <h2 style={h2}>How to play</h2>
        <ul style={{ paddingLeft: '1.2rem' }}>
          <li>Everyone gets the same painting each day. A new one unlocks at midnight Istanbul time (21:00 GMT, 4 pm Eastern).</li>
          <li>Start typing a painting&apos;s title or the artist&apos;s name and pick from the list.</li>
          <li>🟩 correct, 🟨 right artist but a different painting, 🟥 wrong, ⬛ skipped.</li>
          <li>After two wrong guesses you get the year as a hint; after four, the artist.</li>
          <li>Share your result as coloured squares without giving the answer away.</li>
        </ul>

        <h2 style={h2}>Which paintings are in the game?</h2>
        <p>
          The game cycles through some of the most recognisable works in Western art, from the Renaissance to the early twentieth century:
          Leonardo&apos;s Mona Lisa and The Last Supper, Van Gogh&apos;s The Starry Night, Munch&apos;s The Scream, Klimt&apos;s The Kiss,
          Vermeer&apos;s Girl with a Pearl Earring, Botticelli&apos;s The Birth of Venus, Hokusai&apos;s The Great Wave and many more,
          including a few surprises such as Osman Hamdi Bey&apos;s The Tortoise Trainer. All images are public-domain museum photographs from Wikimedia Commons.
        </p>

        <h2 style={h2}>Tips for guessing a painting from a detail</h2>
        <p>
          Look at the brushwork before the subject: thick, swirling strokes point to Van Gogh, soft blurred edges (sfumato) to Leonardo,
          flat gold patterns to Klimt. The colour of the light helps too, from the cool daylight of Dutch interiors to the warm glow of
          Venetian painting. If you are stuck, skip once: the image zooms out and the composition often gives it away.
        </p>
        <p>
          Want more? Try our <Link href="/en/quiz/which-famous-painting-are-you" style={{ color: 'var(--terra)' }}>Which Famous Painting Are You?</Link> quiz,
          the <Link href="/en/quiz/art-terms-quiz-chiaroscuro-sfumato-and-more" style={{ color: 'var(--terra)' }}>art terms quiz</Link>,
          or read the stories behind <Link href="/yazi/van-goghs-starry-night" style={{ color: 'var(--terra)' }}>The Starry Night</Link> and
          {' '}<Link href="/yazi/mona-lisa-meaning" style={{ color: 'var(--terra)' }}>the Mona Lisa</Link>.
        </p>
      </section>
    </div>
  )
}
