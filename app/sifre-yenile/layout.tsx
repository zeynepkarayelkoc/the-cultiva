import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Yeni şifre belirle',
  robots: { index: false, follow: false },
}

export default function SifreYenileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
