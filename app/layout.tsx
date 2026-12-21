import type { Metadata } from 'next'
import './style.css'
import SiteMotion from './SiteMotion'

export const metadata: Metadata = {
  title: '2. El | Oto ve Emlak İlanları',
  description: '2. El otomobil ve emlak ilan platformu.',
  icons: { icon: '/favicon.png' },
}

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr"><body><SiteMotion/>{children}</body></html>
}
