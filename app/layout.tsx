import { Inter, Manrope } from 'next/font/google'
import type { Metadata } from 'next'
import './style.css'
import SiteMotion from './SiteMotion'

const inter = Inter({subsets:['latin','latin-ext'], variable:'--font-inter', display:'swap'})
const manrope = Manrope({subsets:['latin','latin-ext'], variable:'--font-manrope', display:'swap'})

export const metadata: Metadata = {
  title: '2. El | Oto ve Emlak İlanları',
  description: '2. El otomobil ve emlak ilan platformu.',
  icons: { icon: '/brand-navy.png' },
}

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr" className={`${inter.variable} ${manrope.variable}`}><body><SiteMotion/>{children}</body></html>
}
