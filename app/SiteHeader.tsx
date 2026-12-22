'use client'
import type { Dispatch, SetStateAction } from 'react'
import { useState, useEffect } from 'react'
import { CarFront, House, Calculator, Zap, Search, Moon, Sun, Heart, Plus, Mail, UserRound } from 'lucide-react'

import LocationPicker from './LocationPicker'
import { KiyaslaBrand } from './Kiyasla'
import './premium-header.css'

type Props = {
  mobile: boolean
  setMobile: Dispatch<SetStateAction<boolean>>
  navyTheme: boolean
  setNavyTheme: Dispatch<SetStateAction<boolean>>
  open: (id: string) => void
  browse: (id: string) => void
  onSearch?: (term: string) => void
  onLocationChange?: (city: string) => void
  category?: string
}

export default function SiteHeader({ navyTheme, setNavyTheme, open, browse, onSearch, onLocationChange, category }: Props) {
  const [term,setTerm] = useState('')
  function search() {
    if(onSearch) onSearch(term.trim())
    else window.location.href='/?q='+encodeURIComponent(term.trim())+'#featured'
  }
  const [account,label]=useState('Giriş Yap')
  useEffect(()=>{try{const role=sessionStorage.getItem('2el-demo-role');if(role==='seller'||role==='buyer')label(role==='seller'?'Satıcı':'Alıcı')}catch{}},[])
  return <header className="premium-header">
    <svg className="ribbon" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sea" x2="0" y2="1"><stop stopColor="#194e80"/><stop offset="1" stopColor="#03294f"/></linearGradient></defs><path fill="url(#sea)" stroke="#ffca08" strokeWidth="2" d="M-5 44H195C242 44 231 88 283 88H1450V151H-5Z"/><path fill="#ffca08" d="M1310 150C1370 150 1362 88 1440 88V150Z"/></svg><div className="premium-wrap">
      <a className="premium-logo" href="/" aria-label="2.el.tr ana sayfa">
        <img src="/header-brand.webp" alt="2.el.tr"/>
      </a>
      <div className="premium-top">
        <form className="premium-search" role="search" onSubmit={e=>{e.preventDefault();search()}}>
          <Search size={25} strokeWidth={2.2}/><input aria-label="İlanlarda ara" placeholder="Kelime, ilan no veya marka/model ile ara..." value={term} onChange={e=>setTerm(e.target.value)}/><button type="submit">Ara</button>
        </form>
        <LocationPicker onChange={city=>{ if(onLocationChange) onLocationChange(city); else window.location.href='/?location='+encodeURIComponent(city)+'#featured' }}/>
        <div className="premium-actions">
          <button type="button" onClick={()=>open('favorites')} aria-label="Favoriler"><Heart/><span>Favoriler</span></button>
          <button type="button" onClick={()=>open('messages')} aria-label="Mesajlar"><Mail/><span>Mesajlar</span></button>
          <button type="button" onClick={()=>window.location.assign('/giris')} aria-label={account} title={account}><UserRound/><span>{account}</span></button>
        </div>
        <button className="premium-post" type="button" onClick={()=>open('sell')}><Plus size={23} strokeWidth={2.6}/><span>Hızlı İlan Ver</span></button>
      </div>
      <nav className="premium-nav" aria-label="Ana menü">
        <button aria-current={category === 'oto' ? 'page' : undefined} onClick={()=>window.location.assign('/oto')}><CarFront/><span>Oto İlanları</span></button>
        <button aria-current={category === 'emlak' ? 'page' : undefined} onClick={()=>window.location.assign('/emlak')}><House/><span>Emlak İlanları</span></button>
        <button className="premium-compare" onClick={()=>open('compare')} aria-label="Kıyasla - ilan karşılaştır"><KiyaslaBrand light/></button>
        <button onClick={()=>open('cost')}><Calculator/><span>Gerçek Maliyet</span></button>
        <button aria-current={category==='acil'?'page':undefined} onClick={()=>browse('acil')}><Zap color="#ffd128"/><span>ACİL İlanlar</span></button>
        <button className="premium-theme" onClick={()=>setNavyTheme(v=>!v)} aria-label="Tema değiştir" title="Tema değiştir">{navyTheme?<Sun/>:<Moon/>}</button>
      </nav>
    </div>
  </header>
}
