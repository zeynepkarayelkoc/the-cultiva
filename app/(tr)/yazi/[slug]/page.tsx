import YaziSayfasi, { yaziMetadata, yaziStatikParametreleri } from '@/components/YaziSayfasi'


// Sayfa 1 gün önbellekte kalır (Vercel ISR yazma kotası). Panelden kayıt önbelleği
// hemen temizler (api/yenile, api/yazi-kaydet), o yüzden değişiklikler beklemez.
// force-dynamic her ziyarette sıfırdan üretiyordu, sayfa hızını düşürüyordu.
export const revalidate = 86400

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
