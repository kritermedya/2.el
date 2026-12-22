'use client'

import {
  MessageCircle, CheckCircle2, ScanLine, Pencil, ArrowRight, Camera, CarFront, ChevronDown, ChevronLeft, ChevronRight, ChevronsRight,
  Heart, House, Menu, Plus, Search, Send, Sparkles, SquarePen, UserRound, X,
  Calculator, Zap, Columns2, Moon, Sun, Instagram, Facebook, Youtube, Linkedin,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CompareDemo, SellDemo } from './DemoModules'
import { readProvince, provinces } from './location'
import { KiyaslaBrand } from './Kiyasla'
import SiteHeader from './SiteHeader'
import { content, stages, listingImages } from './content'
import { exampleListings } from './example-listings'

const groups = [
  {id:'emlak',label:'Emlak',Icon:House,items:['Konut','İş Yeri','Arsa','Konut Projeleri','Bina','Devre Mülk','Turistik Tesis']},
  {id:'oto',label:'Vasıta',Icon:CarFront,items:['Otomobil','Arazi, SUV & Pickup','Elektrikli Araçlar','Motosiklet','Minivan & Panelvan','Ticari Araçlar','Kiralık Araçlar','Deniz Araçları','Hasarlı Araçlar','Klasik Araçlar','Karavan','Tarım Araçları']}
]
function subcategory(item: typeof exampleListings[number]) {
  return item.category==='emlak' ? 'Konut' : item.id==='oto-6' ? 'Arazi, SUV & Pickup' : 'Otomobil'
}
const urgent = new Set(['oto-2','emlak-2','oto-3','emlak-3','oto-8','emlak-9'])
const stepIcons = [Camera, Sparkles, SquarePen, Send]
const activeSlides = content.slides.filter(slide => slide.active).sort((a, b) => a.order - b.order)
const labels: Record<string, string> = {
  sell: 'Hızlı İlan Ver', match: 'Sen ne aradığını söyle, ilan seni bulsun', cost: 'Gerçek Maliyet Hesabı',
  notes: 'Notlarım', favorites: 'Favorilerim', compare: 'İlan Karşılaştırma',
  messages:'Mesajlar', login:'Giriş Yap', how: 'Nasıl Çalışır?', listing: 'İlan ayrıntıları',
}


export default function Home() {
  const [city,setCity] = useState('')
  const [slideIndex, setSlideIndex] = useState(0)
  const [category, setCategory] = useState('oto')
  const [sub,setSub] = useState('')
  const [expanded,setExpanded] = useState(false)
  const [menuOpen,setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState('')
  const [panel, setPanel] = useState('')
  const [mobile, setMobile] = useState(false)
  const [navyTheme, setNavyTheme] = useState(false)
  const [compared, setCompared] = useState<string[]>([])
  const dialog = useRef<HTMLDialogElement>(null)
  const listings = useRef<HTMLElement>(null)
  const slide = activeSlides[slideIndex]
  const singleSlide = activeSlides.length === 1

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const place=params.get('location')
    setCity(place!==null && (!place || provinces.includes(place)) ? place : readProvince())
    const panel = params.get('panel')
    if (panel && ['sell', 'compare', 'cost', 'how', 'favorites', 'messages', 'login'].includes(panel)) {
      setPanel(panel)
      dialog.current?.showModal()
    }
    const category = params.get('category')
    if (category === 'oto' || category === 'emlak' || category === 'acil') {
      if(category !== 'acil') setCategory(category)
      setFilter(category)
      window.setTimeout(() => listings.current?.scrollIntoView(), 100)
    }
    if (params.get('focus') === 'search') window.setTimeout(() => document.getElementById('site-search')?.focus(), 100)
    const q = params.get('q')
    if (q) {
      setQuery(q)
      setSearch(q)
      setFilter('all')
      window.setTimeout(() => listings.current?.scrollIntoView(), 100)
    }
    const id = params.get('compare')
    if (id && exampleListings.some(item => item.id === id)) {
      setCompared([id])
      setPanel('compare')
      dialog.current?.showModal()
    }
  }, [])

  function toggleCompare(id: string) {
    setCompared(current => {
      if (current.includes(id)) return current.filter(entry => entry !== id)
      const category = exampleListings.find(item => item.id === id)?.category
      const compatible = current.filter(entry => exampleListings.find(item => item.id === entry)?.category === category)
      return [...compatible.slice(-1), id]
    })
  }

  function compareListing(id: string) {
    if (!compared.includes(id)) toggleCompare(id)
    open('compare')
  }

  function open(id: string) {
    setPanel(id)
    setMobile(false)
    dialog.current?.showModal()
  }

  function browse(id: string, term = '') {
    if(id !== 'acil') setCategory(id)
    setFilter(id)
    setSub('')
    setSearch(term)
    setMobile(false)
    listings.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function moveSlide(offset: number) {
    setSlideIndex(index => (index + offset + activeSlides.length) % activeSlides.length)
  }

  const visibleListings = exampleListings.filter(item => (
    (!city || item.location.split(' · ')[0] === city) &&
    (!sub || subcategory(item)===sub) &&
    (filter === 'all' || (filter === 'acil' ? urgent.has(item.id) : item.category === filter)) &&
    [item.title, item.location, item.id, item.specs].join(' ').toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr'))
  ))

  return <div className="site" data-theme={navyTheme ? 'navy' : 'yellow'}>
    <SiteHeader mobile={mobile} setMobile={setMobile} navyTheme={navyTheme} setNavyTheme={setNavyTheme} open={open} browse={browse} category={filter==='all'?category:filter} onLocationChange={value=>{setCity(value);listings.current?.scrollIntoView()}} onSearch={value=>{setSub('');setQuery(value);setSearch(value);setFilter('all');listings.current?.scrollIntoView()}}/>
    <div className="market-frame">
      <aside className="market-side" aria-label="İlan kategorileri">
        <button className="market-toggle" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{sub || 'Kategoriler'}<ChevronDown size={18}/></button>
        <div className={menuOpen?'market-links expanded':'market-links'}>
        {groups.map(({id,label,Icon,items})=>{
          const pool=exampleListings.filter(x=>x.category===id && (!city||x.location.split(' · ')[0]===city))
          function pick(value:string) {
            setCategory(id)
            setFilter(id)
            setSearch('')
            setQuery('')
            setSub(value)
            setMenuOpen(false)
            requestAnimationFrame(()=>listings.current?.scrollIntoView({behavior:'smooth'}))
          }
          return <div className="market-group" key={id}>
            <button className="market-parent" aria-pressed={filter===id&&!sub} onClick={()=>pick('')}><Icon size={19}/>{label}<small>{pool.length}</small></button>
            {items.slice(0,expanded?items.length:9).map(name=><button key={name} aria-pressed={sub===name} onClick={()=>pick(name)}>{name}<small>{pool.filter(x=>subcategory(x)===name).length}</small></button>)}
            {items.length>9&&<button className="market-more" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Daha az göster':'Tümünü göster'}<ChevronDown size={14}/></button>}
          </div>
        })}
        </div>
      </aside>
    <main>
      <section className="air-slide" aria-label="Hızlı ilan verme">
        <picture key={slide.desktop}><img src={slide.desktop} alt="" fetchPriority="high"/></picture>
        <div className="banner-copy">
          <h1>{slide.lines[0]}<br/>{slide.lines[1]}</h1>
          <p>{slide.lines[2]}</p>
          <button onClick={()=>open(slide.action)}>{slide.button}<ArrowRight size={17}/></button>
        </div>
        {!singleSlide && <><button className="slider-arrow previous" aria-label="Önceki slayt" disabled={singleSlide} onClick={() => moveSlide(-1)}><ChevronLeft/></button>
        <button className="slider-arrow next" aria-label="Sonraki slayt" disabled={singleSlide} onClick={() => moveSlide(1)}><ChevronRight/></button>
        <div className="indicators">{activeSlides.map((item, index) => <button key={item.order} aria-label={`Slayt ${index + 1}`} aria-current={slideIndex === index} onClick={() => setSlideIndex(index)}/>)}</div></>}
      </section>
      <div className="shell">
        <form className="search" onSubmit={event => { event.preventDefault(); browse(category, query.trim()) }}>
          <div className="switch" role="group" aria-label="İlan kategorisi">
            <button type="button" aria-pressed={category === 'oto'} onClick={() => setCategory('oto')}><CarFront/> Oto</button>
            <button type="button" aria-pressed={category === 'emlak'} onClick={() => setCategory('emlak')}><House/> Emlak</button>
          </div>
          <label className="query"><Search aria-hidden="true"/><input id="site-search" aria-label="İlan ara" placeholder={category === 'oto' ? 'Marka, model veya ilan no ile ara...' : 'Konum, emlak türü veya ilan no ile ara...'} value={query} onChange={event => setQuery(event.target.value)}/></label>
          <button className="yellow search-submit">Ara <ArrowRight/></button>
        </form>
        <section aria-label="Hızlı işlemler" className="quick-pair">
          <button onClick={()=>open('match')}><MessageCircle aria-hidden="true"/>Ne istediğini söyle, ilan seni bulsun</button>
          <button className="sell-film" onClick={()=>open('sell')} aria-label="30 saniyede ilan ver">
            <span className="film-phone" aria-hidden="true">
              <img src="/bmw-1.webp" alt=""/>
              <ScanLine/><span className="film-scan"/><span className="film-flash"/>
            </span>
            <span className="film-caption">30 saniyede ilan ver
              <span className="film-scenes" aria-hidden="true">
                <span>Fotoğrafı çek</span>
                <span><Sparkles/> Araç analiz ediliyor…</span>
                <span>BMW 520i · 2021 · 48.500 km</span>
                <span><Pencil/> Fiyat <b>3.250.000 TL</b></span>
                <span><CheckCircle2/> Örnek ilan yayında</span>
              </span>
            </span>
            <ArrowRight aria-hidden="true"/>
          </button>
        </section>
        <style>{`
          .quick-pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}
          .quick-pair button{display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:10px 14px;border:1px solid #dce6f0;border-radius:14px;background:#f5f9fd;color:#13375d;font-size:15px;line-height:1.4}
          .quick-pair button+button{background:#fff9e6;border-color:#f4e6b7}
          .site .quick-pair button svg.lucide{scale:1;width:22px;height:22px;stroke-width:1.8}
          .quick-pair button:hover{border-color:#9bb7d1;background:#ebf3fb}
          .quick-pair button+button:hover{border-color:#e4c35a;background:#fff2bf}
          @media(max-width:700px){.quick-pair{grid-template-columns:1fr;gap:7px}.quick-pair button{min-height:46px;font-size:13px;justify-content:flex-start;text-align:left}}
          .quick-pair .sell-film{padding:8px 14px;gap:14px;text-align:left}
          .film-phone{position:relative;display:block;width:86px;height:49px;flex:none;background:#102e50;border:3px solid #102e50;border-radius:10px;overflow:hidden;box-shadow:0 3px 7px #11325920}
          .film-phone img{width:100%;height:100%;object-fit:cover}
          .site .sell-film .film-phone svg.lucide{position:absolute;inset:0;margin:auto;width:38px;height:38px;color:#fff;filter:drop-shadow(0 1px 2px #122b44)}
          .film-scan,.film-flash{position:absolute;inset:0;opacity:0;background:white}
          .film-scan{height:2px;background:#ffdb47;box-shadow:0 0 7px #ffda30}
          .film-caption{display:block;min-width:0}
          .film-scenes{display:grid;align-items:center;margin-top:3px;font-size:12px;line-height:18px;font-weight:500;color:#425874}
          .film-scenes>span{grid-area:1/1;display:flex;align-items:center;gap:5px;opacity:0;white-space:nowrap}
          .film-scenes>span:first-child{opacity:1}
          .site .sell-film .film-scenes svg.lucide{width:14px;height:14px}
          .film-scenes b{border-radius:4px;background:#ffeb99;padding:0 4px}
          .film-scenes>span:last-child{color:#11674e}
          @media(prefers-reduced-motion:no-preference){
            .film-scenes>span{animation:film-step 10s ease-in-out infinite}
            .film-scenes>span:nth-child(2){animation-delay:2s}
            .film-scenes>span:nth-child(3){animation-delay:4s}
            .film-scenes>span:nth-child(4){animation-delay:6s}
            .film-scenes>span:nth-child(5){animation-delay:8s}
            .film-phone img{animation:film-focus 10s ease-in-out infinite}
            .film-phone svg{animation:film-target 10s ease-in-out infinite}
            .film-flash{animation:film-shutter 10s ease infinite}
            .film-scan{animation:film-analyse 10s linear infinite}
            .film-scenes b{animation:film-edit 10s steps(12) infinite}
          }
          @keyframes film-step{0%,21%,100%{opacity:0;transform:translateY(2px)}3%,18%{opacity:1;transform:none}}
          @keyframes film-focus{0%,100%{transform:scale(1.26)}14%,91%{transform:scale(1)}}
          @keyframes film-target{0%,16%{opacity:1}19%,96%{opacity:0}100%{opacity:1}}
          @keyframes film-shutter{0%,15%,20%,100%{opacity:0}17%{opacity:.85}}
          @keyframes film-analyse{0%,20%{opacity:0;transform:translateY(0)}22%,37%{opacity:1}40%,100%{opacity:0;transform:translateY(43px)}}
          @keyframes film-edit{0%,62%{clip-path:inset(0 100% 0 0)}73%,100%{clip-path:inset(0)}}
          @media(max-width:700px){.quick-pair .sell-film{padding:8px 10px;gap:10px}.film-phone{width:70px;height:44px}.film-scenes{font-size:11px}.sell-film>svg{margin-left:auto}}
          @media(max-width:380px){.sell-film>svg{display:none}.film-phone{width:60px}.film-scenes{font-size:10px}}
        `}</style>
        <section className="listings" ref={listings} aria-labelledby="featured">
          <div className="listing-head"><div><h2 id="featured">{sub || (filter==='acil'?'Acil İlanlar':'Öne Çıkan İlanlar')}</h2><p>{city || 'Türkiye'} · {visibleListings.length} örnek ilan</p></div>
            <button className="demo-primary" onClick={() => open('compare')}><KiyaslaBrand light/> {compared.length > 0 && `(${compared.length})`}</button>
            <div className="filters" aria-label="İlan vitrini kategorisi">{[['all','Tümü'],['oto','Oto'],['emlak','Emlak'],['acil','Acil']].map(([id, name]) => <button key={id} aria-pressed={filter === id} onClick={() => { setSub(''); setFilter(id); setSearch('') }}>{name}</button>)}</div>
          </div>
          <div className="listing-grid">{visibleListings.map(item => <article className="listing" key={item.id}>
            <a className="listing-picture" href={`/ilan/${item.id}/`} aria-label={item.title}>{urgent.has(item.id)&&<span className="urgent-label">ACİL</span>}<img src={listingImages[exampleListings.indexOf(item)]} alt="" loading="lazy"/></a>
            <div className="listing-body"><h3><a href={`/ilan/${item.id}/`}>{item.title}</a></h3><strong>{item.price}</strong><p>{item.location}</p><small>{item.specs}</small>
              <div className="listing-actions"><button aria-label="Favoriye ekle" onClick={() => open('favorites')}><Heart/></button><button aria-label="Not ekle" onClick={() => open('notes')}><SquarePen/></button><button aria-label="Karşılaştır" onClick={() => compareListing(item.id)}><Columns2/></button></div>
            </div>
          </article>)}</div>
          {!visibleListings.length && <p role="status">Örnek ilanlar arasında sonuç bulunamadı.</p>}
        </section>
      </div>
    </main></div>
    <footer>{content.footer}</footer>
    <dialog className={panel === 'sell' || panel === 'compare' ? 'demo-dialog' : ''} ref={dialog} aria-labelledby="dialog-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <button className="close icon-button" aria-label="Kapat" onClick={() => dialog.current?.close()}><X/></button>
      <h2 id="dialog-title">{panel==='compare'?<><KiyaslaBrand/> · Karar senin.</>:labels[panel]}</h2>
      {panel === 'match' ? <form className="demo-tool" onSubmit={e=>{
        e.preventDefault()
        const term=String(new FormData(e.currentTarget).get('want')||'').trim()
        setQuery(term); setSearch(term); setFilter('all'); setSub('')
        dialog.current?.close()
        listings.current?.scrollIntoView({behavior:'smooth'})
      }}>
        <label className="demo-field">Ne arıyorsun?<input required name="want" placeholder="Örneğin BMW veya 3+1" /></label>
        <button className="demo-primary" type="submit">Eşleşen ilanları göster</button>
      </form> : panel === 'sell' ? <SellDemo/> : panel === 'compare' ? <CompareDemo selected={compared} toggle={toggleCompare}/> : panel === 'how' ? <p>{stages.join(' → ')}</p> : <p>Bu bölüm ana sayfa tasarımı onaylandıktan sonra geliştirilecek.</p>}
    </dialog>
  </div>
}
