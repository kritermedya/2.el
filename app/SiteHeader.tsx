'use client'

import type { Dispatch, SetStateAction } from 'react'
import { CarFront, House, Columns2, Instagram, Facebook, Youtube, Linkedin, Send, Sparkles, Search, Moon, Sun, Heart, Plus, Menu, X } from 'lucide-react'
import { content } from './content'

type Props = {
  mobile: boolean
  setMobile: Dispatch<SetStateAction<boolean>>
  navyTheme: boolean
  setNavyTheme: Dispatch<SetStateAction<boolean>>
  open: (id: string) => void
  browse: (id: string) => void
}

export default function SiteHeader({ mobile, setMobile, navyTheme, setNavyTheme, open, browse }: Props) {
  return <header className="masthead">
      <div className="masthead-top">
        <div className="masthead-socials" aria-label="Sosyal medya">
          {[[Instagram,'Instagram','https://www.instagram.com/'],[Facebook,'Facebook','https://www.facebook.com/'],[Youtube,'YouTube','https://www.youtube.com/'],[Linkedin,'LinkedIn','https://www.linkedin.com/'],[Send,'Telegram','https://telegram.org/']].map(([Icon,name,url]) => {
            const Symbol = Icon as typeof Instagram
            return <a key={String(name)} href={String(url)} target="_blank" rel="noreferrer" aria-label={String(name)}><Symbol size={16}/></a>
          })}
        </div>
        <div className="masthead-utilities">
          <button className="masthead-ai" onClick={() => open('sell')}><Sparkles size={16}/> Yapay Zekâ Asistanı</button>
          <button aria-label="İlan ara" onClick={() => { const field = document.getElementById('site-search'); if (field) { field.focus(); field.scrollIntoView({behavior:'smooth',block:'center'}) } else { window.location.href = '/?focus=search' } }}><Search size={18}/></button>
          <button aria-label="Tema değiştir" onClick={() => setNavyTheme(value => !value)}>{navyTheme ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button aria-label="Favorilerim" onClick={() => open('favorites')}><Heart size={18}/></button>
        </div>
      </div>
      <div className="masthead-bar">
        <a className="masthead-logo" href="/" aria-label="2. El ana sayfa"><img src={content.logo} alt="2. El"/></a>
        <button className="masthead-menu" type="button" aria-label="Menü" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button>
        <nav className={mobile ? 'masthead-nav is-open' : 'masthead-nav'} aria-label="Ana menü">
          <div className="masthead-left">
            <button onClick={() => browse('oto')}><CarFront size={18}/> Oto İlanları</button>
            <button onClick={() => browse('emlak')}><House size={18}/> Emlak İlanları</button>
            <button onClick={() => open('compare')}><Columns2 size={18}/> Karşılaştır</button>
          </div>
          <div className="masthead-right">
            <button onClick={() => open('cost')}>Gerçek Maliyet</button>
            <button onClick={() => open('how')}>Nasıl Çalışır?</button>
            <button className="masthead-post" onClick={() => open('sell')}><Plus size={18}/> İlan Ver</button>
          </div>
        </nav>
      </div>
    </header>
}
