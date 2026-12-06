import YaziSayfasi, { yaziMetadata, yaziStatikParametreleri } from '@/components/YaziSayfasi'


// Yazılar sık değişmiyor, 5 dakikada bir yenilenmesi yeterli.
// force-dynamic her ziyarette sıfırdan üretiyordu, sayfa hızını düşürüyordu.
export const revalidate = 300

// Önbelleğin ön koşulu: generateStaticParams olmadan rota tamamen dinamik olur
// (PROJE.md, "Bilinmesi gereken tuhaflıklar" 10).
export function generateStaticParams() {
  return yaziStatikParametreleri('tr')
}

type Props = { params: Promise<{ slug: string }> }

export function generateMetadata({ params }: Props) {
  return yaziMetadata(params, 'tr')
}

export default function Page({ params }: Props) {
  return <YaziSayfasi params={params} beklenenDil="tr" />
}
