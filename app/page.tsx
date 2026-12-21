'use client'

import {
  ArrowRight, Camera, CarFront, ChevronDown, ChevronLeft, ChevronRight, ChevronsRight,
  Heart, House, Menu, Plus, Search, Send, Sparkles, SquarePen, UserRound, X,
  Calculator, Zap, Columns2, Moon, Sun, Instagram, Facebook, Youtube, Linkedin,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CompareDemo, SellDemo } from './DemoModules'
import OpeningAnimation from './OpeningAnimation'
import { content, stages, listingImages } from './content'
import { exampleListings } from './example-listings'

const stepIcons = [Camera, Sparkles, SquarePen, Send]
const featureIcons = { cost: Calculator, sell: Zap, notes: SquarePen }
const activeSlides = content.slides.filter(slide => slide.active).sort((a, b) => a.order - b.order)
const labels: Record<string, string> = {
  sell: 'Hızlı İlan Ver', match: 'Akıllı Eşleşme', cost: 'Gerçek Maliyet Hesabı',
  notes: 'Notlarım', favorites: 'Favorilerim', compare: 'İlan Karşılaştırma',
  how: 'Nasıl Çalışır?', listing: 'İlan ayrıntıları',
}

function MatchIcon() {
  return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M5 40V23a17 17 0 1 1 11 16L5 44Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round"/>
    <circle cx="24" cy="22" r="7" stroke="white" strokeWidth="3"/>
    <path d="m29 27 5 5" stroke="white" strokeWidth="3" strokeLinecap="round"/>
  </svg>
}

export default function Home() {
  const [slideIndex, setSlideIndex] = useState(0)
  const [category, setCategory] = useState('oto')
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
    setCategory(id)
    setFilter(id)
    setSearch(term)
    setMobile(false)
    listings.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function moveSlide(offset: number) {
    setSlideIndex(index => (index + offset + activeSlides.length) % activeSlides.length)
  }

  const visibleListings = exampleListings.filter(item => (
    (filter === 'all' || item.category === filter) &&
    [item.title, item.location, item.id, item.specs].join(' ').toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr'))
  ))

  return <div className="site" data-theme={navyTheme ? 'navy' : 'yellow'}>
    <OpeningAnimation/>
    <header className="masthead">
      <div className="masthead-top">
        <div className="masthead-socials" aria-label="Sosyal medya">
          {[[Instagram,'Instagram','https://www.instagram.com/'],[Facebook,'Facebook','https://www.facebook.com/'],[Youtube,'YouTube','https://www.youtube.com/'],[Linkedin,'LinkedIn','https://www.linkedin.com/'],[Send,'Telegram','https://telegram.org/']].map(([Icon,name,url]) => {
            const Symbol = Icon as typeof Instagram
            return <a key={String(name)} href={String(url)} target="_blank" rel="noreferrer" aria-label={String(name)}><Symbol size={16}/></a>
          })}
        </div>
        <div className="masthead-utilities">
          <button className="masthead-ai" onClick={() => open('sell')}><Sparkles size={16}/> Yapay Zekâ Asistanı</button>
          <button aria-label="İlan ara" onClick={() => { document.getElementById('site-search')?.focus(); document.getElementById('site-search')?.scrollIntoView({behavior:'smooth',block:'center'}) }}><Search size={18}/></button>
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
    <main>
      <section className="hero" aria-label="Hızlı ilan verme">
        <picture className="hero-art" key={slide.desktop}>
          <source media="(max-width: 700px)" srcSet={slide.mobile}/>
          <img src={slide.desktop} alt="Yapay zekâ kamera ekranı, otomobil ve modern konut" fetchPriority="high"/>
        </picture>
        <div className="hero-copy">
          <h1>{slide.lines[0]}<br/><span>{slide.lines[1]}</span></h1>
          <ol className="stages">{stages.map((stage, index) => {
            const Icon = stepIcons[index]
            return <li key={stage}><span className="step-icon"><Icon/></span><span>{stage}</span>{index < stages.length - 1 && <ChevronsRight className="step-arrow" aria-hidden="true"/>}</li>
          })}</ol>
          <button className="yellow hero-post" onClick={() => open(slide.action)}><Camera/> {slide.button} <ArrowRight/></button>
        </div>
        <button className="slider-arrow previous" aria-label="Önceki slayt" disabled={singleSlide} onClick={() => moveSlide(-1)}><ChevronLeft/></button>
        <button className="slider-arrow next" aria-label="Sonraki slayt" disabled={singleSlide} onClick={() => moveSlide(1)}><ChevronRight/></button>
        <div className="indicators">{activeSlides.map((item, index) => <button key={item.order} aria-label={`Slayt ${index + 1}`} aria-current={slideIndex === index} onClick={() => setSlideIndex(index)}/>)}</div>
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
        <section className="features" aria-label="2. El özellikleri">
          {content.features.map(feature => {
            const Icon = feature.id === 'match' ? MatchIcon : featureIcons[feature.id as keyof typeof featureIcons]
            return <button key={feature.id} className="feature" onClick={() => open(feature.id)}><Icon/><span><strong>{feature.title}</strong><small>{feature.text}</small></span></button>
          })}
        </section>
        <section className="categories" aria-label="İlan kategorileri">
          {content.categories.map(item => <button key={item.id} className="category" onClick={() => browse(item.id)}>
            <span className="category-art"><img src={item.image} alt=""/></span><span className="category-label"><strong>{item.title}</strong><small>{item.text}</small></span><span className="category-arrow"><ArrowRight/></span>
          </button>)}
        </section>
        <section className="listings" ref={listings} aria-labelledby="featured">
          <div className="listing-head"><div><h2 id="featured">Öne Çıkan İlanlar</h2><p>Örnek ilanlar</p></div>
            <button className="demo-primary" onClick={() => open('compare')}><Columns2 size={17}/> Karşılaştır {compared.length > 0 && `(${compared.length})`}</button>
            <div className="filters" aria-label="İlan vitrini kategorisi">{[['all','Tümü'],['oto','Oto'],['emlak','Emlak']].map(([id, name]) => <button key={id} aria-pressed={filter === id} onClick={() => { setFilter(id); setSearch('') }}>{name}</button>)}</div>
          </div>
          <div className="listing-grid">{visibleListings.map(item => <article className="listing" key={item.id}>
            <a className="listing-picture" href={`/ilan/${item.id}/`} aria-label={item.title}><img src={listingImages[exampleListings.indexOf(item)]} alt="" loading="lazy"/></a>
            <div className="listing-body"><h3><a href={`/ilan/${item.id}/`}>{item.title}</a></h3><strong>{item.price}</strong><p>{item.location}</p><small>{item.specs}</small>
              <div className="listing-actions"><button aria-label="Favoriye ekle" onClick={() => open('favorites')}><Heart/></button><button aria-label="Not ekle" onClick={() => open('notes')}><SquarePen/></button><button aria-label="Karşılaştır" onClick={() => compareListing(item.id)}><Columns2/></button></div>
            </div>
          </article>)}</div>
          {!visibleListings.length && <p role="status">Örnek ilanlar arasında sonuç bulunamadı.</p>}
        </section>
      </div>
    </main>
    <footer>{content.footer}</footer>
    <dialog className={panel === 'sell' || panel === 'compare' ? 'demo-dialog' : ''} ref={dialog} aria-labelledby="dialog-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <button className="close icon-button" aria-label="Kapat" onClick={() => dialog.current?.close()}><X/></button>
      <h2 id="dialog-title">{labels[panel]}</h2>
      {panel === 'sell' ? <SellDemo/> : panel === 'compare' ? <CompareDemo selected={compared} toggle={toggleCompare}/> : panel === 'how' ? <p>{stages.join(' → ')}</p> : <p>Bu bölüm ana sayfa tasarımı onaylandıktan sonra geliştirilecek.</p>}
    </dialog>
  </div>
}
