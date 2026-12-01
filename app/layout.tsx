import type { Metadata } from 'next'
import './style.css'

export const metadata: Metadata = {
  title: '2.EL.TR | Oto ve Emlak İlanları',
  description: '2.EL.TR otomobil ve emlak ilan platformu.',
  icons: { icon: '/favicon.png' },
}

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr"><body>{children}</body></html>
}
