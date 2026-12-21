'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Camera, Check, Columns2, MapPin, Sparkles, Upload } from 'lucide-react'
import { exampleListings } from './example-listings'
import { listingImages } from './content'
import './demo-modules.css'

type Listing = typeof exampleListings[number]

export function ListingDetail({ item }: { item: Listing }) {
  const image = listingImages[exampleListings.findIndex(entry => entry.id === item.id)]
  return <div className="demo-detail">
    <a className="demo-back" href="/#featured"><ArrowLeft size={18}/> İlanlara dön</a>
    <div className="demo-detail-grid">
      <div><img className="demo-detail-image" src={image} alt={item.title}/>
        <div className="demo-info"><h2>İlan özellikleri</h2><p>{item.specs}</p><p>İlan no · {item.id}</p></div>
        <div className="demo-info"><h2>Açıklama</h2><p>{item.title} için örnek ilan. Ayrıntılar ve fiyat demo amaçlıdır.</p></div>
      </div>
      <aside className="demo-info"><span className="demo-badge">Örnek ilan</span><h1>{item.title}</h1><strong className="demo-price">{item.price}</strong>
        <p><MapPin size={16}/> {item.location}</p>
        <a className="demo-primary" href={`/?compare=${item.id}#featured`}><Columns2 size={18}/> Karşılaştır</a>
      </aside>
    </div>
  </div>
}

export function CompareDemo({ selected, toggle }: { selected: string[], toggle: (id: string) => void }) {
  const items = exampleListings.filter(item => selected.includes(item.id))
  return <div className="demo-tool">
    <p>Karşılaştırmak için aynı kategoriden iki ilan seçin.</p>
    <div className="demo-choice-list">{exampleListings.map(item => <button key={item.id} type="button"
      aria-pressed={selected.includes(item.id)} onClick={() => toggle(item.id)}>
      <span>{item.title} · {item.location}</span>{selected.includes(item.id) ? <Check size={18}/> : <span>+</span>}
    </button>)}</div>
    {items.length === 2 && <div className="demo-compare-grid">{items.map(item => <article key={item.id}>
      <img src={listingImages[exampleListings.indexOf(item)]} alt=""/><h3>{item.title}</h3>
      <strong>{item.price}</strong><p>{item.specs}</p><p>{item.location}</p>
      <a href={`/ilan/${item.id}/`}>İlana git <ArrowRight size={15}/></a>
    </article>)}</div>}
    {items.length < 2 && <p role="status">Karşılaştırma için {2 - items.length} ilan daha seçin.</p>}
  </div>
}

export function SellDemo() {
  const [photo, setPhoto] = useState('')
  const [category, setCategory] = useState('oto')
  const [ready, setReady] = useState(false)
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [location, setLocation] = useState('')
  const [saved, setSaved] = useState(false)
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo) }, [photo])
  return <div className="demo-tool">
    <span className="demo-badge"><Sparkles size={14}/> AI demo</span>
    <p>Fotoğraf yükleyin, örnek ilan taslağını düzenleyin.</p>
    <label className="demo-upload"><Upload size={19}/> Fotoğraf seç
      <input type="file" accept="image/*" onChange={e => {
        const file = e.target.files?.[0]
        if (file) { setPhoto(URL.createObjectURL(file)); setReady(false); setSaved(false) }
      }}/>
    </label>
    {photo && <img className="demo-preview" src={photo} alt="Seçilen ilan fotoğrafı"/>}
    <label className="demo-field">Kategori<select value={category} onChange={e => {setCategory(e.target.value); setReady(false); setSaved(false)}}>
      <option value="oto">Oto</option><option value="emlak">Emlak</option>
    </select></label>
    {!ready && <button type="button" className="demo-primary" disabled={!photo} onClick={() => {
      setTitle(category === 'oto' ? 'Satılık otomobil' : 'Satılık konut'); setReady(true)
    }}><Camera size={18}/> Demo taslağı oluştur</button>}
    {ready && <form onSubmit={e => {e.preventDefault(); setSaved(true)}}>
      <label className="demo-field">İlan başlığı<input required value={title} onChange={e => setTitle(e.target.value)}/></label>
      <label className="demo-field">Fiyat (TL)<input required type="number" min="1" value={price} onChange={e => setPrice(e.target.value)}/></label>
      <label className="demo-field">Konum<input required value={location} onChange={e => setLocation(e.target.value)}/></label>
      <button className="demo-primary">Demo önizlemeyi tamamla</button>
    </form>}
    {saved && <p role="status"><Check size={16}/> Taslak hazır: {title} · {price} TL · {location}. Demo ilanı yayınlanmadı.</p>}
    <small>AI önerisi örnek metindir. Fotoğraf sunucuya gönderilmez.</small>
  </div>
}
