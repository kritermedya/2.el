'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, BadgeCheck, BedDouble, CalendarDays, Calculator, ChevronLeft, ChevronRight, Heart, Image as ImageIcon, Layers, MapPin, Maximize, MessageCircle, Phone, UserRound, X } from 'lucide-react'
import { exampleListings } from './example-listings'
import { listingImages } from './content'
import DetailFrame from './DetailFrame'
import './property-detail.css'

type Listing = typeof exampleListings[number]
export default function PropertyDetail({ item }: { item: Listing }) {
  const featured = item.id === 'emlak-3'
  const photos = featured ? ['/property-1.webp','/property-2.webp','/property-3.webp'] : [listingImages[exampleListings.indexOf(item)]]
  const title = featured ? 'Oran’da Manzaralı 3+1 Satılık Daire' : item.title
  const [photo, setPhoto] = useState(0)
  const [favorite, setFavorite] = useState(false)
  const [phone, setPhone] = useState(false)
  const [message, setMessage] = useState(false)
  const [sent, setSent] = useState(false)
  const [loan, setLoan] = useState(false)
  const [principal, setPrincipal] = useState(3000000)
  const [rate, setRate] = useState(3)
  const [months, setMonths] = useState(120)
  const [tab, setTab] = useState<'description'|'location'>('description')
  const gallery = useRef<HTMLDialogElement>(null)
  const move = (step: number) => setPhoto(i => (i + step + photos.length) % photos.length)
  const money = (n: number) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(n) + ' TL'
  const r = rate / 100
  const monthly = r ? principal * r / (1 - Math.pow(1 + r, -months)) : principal / months
  const facts = featured ? [['Net Alan','145 m²'],['Isınma','Merkezi'],['Bina Kat Sayısı','12'],['Tapu Durumu','Kat Mülkiyetli'],['Bulunduğu Kat','4. Kat'],['Bina Yaşı','5'],['Banyo Sayısı','2'],['Mutfak','Açık Mutfak'],['Balkon','Var'],['Asansör','Var'],['Otopark','Kapalı Otopark'],['Kullanım Durumu','Boş'],['Site İçerisinde','Evet'],['Krediye Uygun','Evet']] : [['Konum',item.location],['Özellikler',item.specs],['İlan No',item.id],['Durum','Satılık']]
  return <DetailFrame><div className="property-page">
    <main className="property-shell">
      <nav className="property-crumb" aria-label="Sayfa yolu"><a href="/">Anasayfa</a> / <a href="/?category=emlak#featured">Emlak</a> / Satılık / <strong>{featured ? 'Daire' : 'İlan'}</strong></nav>
      <div className="property-title">
        <div><span className="property-tag">{featured ? 'Satılık Daire' : 'Satılık Emlak'}</span><h1>{title}</h1><p><MapPin size={20}/> {featured ? 'Ankara / Çankaya / Oran' : item.location}</p></div>
        <button className="property-heart" aria-label="Favori durumunu değiştir" aria-pressed={favorite} onClick={() => setFavorite(!favorite)}><Heart fill={favorite ? '#ffc900' : 'none'}/></button>
      </div>
      <div className="property-top">
        <div className={'property-gallery ' + (photos.length === 1 ? 'single' : '')}>
          {photos.map((src,i) => <button className={'property-photo photo-' + i} key={src} onClick={() => {setPhoto(i);gallery.current?.showModal()}} aria-label={'Fotoğraf ' + (i+1) + ' büyüt'}>
            <img src={src} alt={['Salon','Mutfak','Balkon'][i] || title}/>
          </button>)}
          <button className="property-all" onClick={() => {setPhoto(0);gallery.current?.showModal()}}><ImageIcon size={18}/> Tüm Fotoğraflar <span>{photos.length} Fotoğraf</span></button>
        </div>
        <aside className="property-card property-seller">
          <span>Satış Fiyatı</span><strong className="property-price">{featured ? '8.750.000 TL' : item.price}</strong>
          <button className="property-outline" onClick={() => setLoan(!loan)} aria-expanded={loan}><Calculator size={18}/> Kredi Hesapla</button>
          {loan && <div className="property-loan">
            <label>Kredi tutarı (TL)<input type="number" min="0" value={principal} onChange={e => setPrincipal(Math.max(0,Number(e.target.value)))}/></label>
            <label>Aylık faiz (%)<input type="number" min="0" step=".1" value={rate} onChange={e => setRate(Math.max(0,Number(e.target.value)))}/></label>
            <label>Vade (ay)<input type="number" min="1" max="360" value={months} onChange={e => setMonths(Math.min(360,Math.max(1,Number(e.target.value))))}/></label>
            <strong>Aylık taksit · {money(monthly)}</strong><small>Demo hesaplama, masraflar hariçtir.</small>
          </div>}
          <button className="property-primary" onClick={() => setPhone(!phone)}><Phone size={19}/> {phone ? 'Telefonu Gizle' : 'Telefonu Göster'}</button>
          {phone && <p role="status">Demo telefon · 05** *** ** **</p>}
          <button className="property-outline" onClick={() => setMessage(!message)}><MessageCircle size={19}/> Mesaj Gönder</button>
          {message && <form className="property-loan" onSubmit={e => {e.preventDefault();setSent(true)}}><textarea required placeholder="Mesajınızı yazın"/><button className="property-primary">Demo mesajını hazırla</button>{sent && <small role="status">Mesaj hazır, demo ortamında gönderilmedi.</small>}</form>}
          <div className="property-agent"><span><UserRound/></span><div><strong>Mert Kaya <BadgeCheck size={17} color="#1674dd"/></strong><small>Bireysel Satıcı · Demo</small></div></div>
        </aside>
      </div>
      <section className="property-facts" aria-label="Öne çıkan özellikler">
        {[[BedDouble,featured ? '3+1' : item.specs.split(' · ')[0],'Oda'],[Maximize,featured ? '165 m²' : 'Brüt','Brüt'],[Layers,featured ? '4. Kat' : '—','Kat'],[CalendarDays,featured ? '5 Yaş' : '—','Bina yaşı']].map(([Icon,value,label]) => {
          const Symbol = Icon as typeof BedDouble
          return <div key={String(label)}><Symbol size={30}/><span><strong>{String(value)}</strong><small>{String(label)}</small></span></div>
        })}
      </section>
      <div className="property-information">
        <section className="property-card"><h2>İlan Detayları</h2><dl className="property-rows">{facts.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
        <section className="property-card"><div className="property-tabs"><button aria-pressed={tab === 'description'} onClick={() => setTab('description')}>İlan Açıklaması</button><button aria-pressed={tab === 'location'} onClick={() => setTab('location')}>Konum</button></div>
          {tab === 'description' ? <p>{featured ? 'Çankaya Oran’da, 5 yıllık bakımlı binada, geniş ve ferah 3+1 dairemiz satılıktır. Modern mimarisi, açık plan salonu, kaliteli malzemeleri ve şehir manzarasıyla aile yaşamı için ideal bir konumdadır.' : title + ' için örnek ilan açıklaması.'}</p> : <p><MapPin size={17}/> {featured ? 'Ankara, Çankaya, Oran' : item.location} · Yaklaşık konum</p>}
        </section>
      </div>
      <section className="property-card property-related"><h2>Benzer İlanlar</h2><div>{exampleListings.filter(x => x.category === 'emlak' && x.id !== item.id).map(x => <a key={x.id} href={'/ilan/' + x.id + '/'}><img src={x.id === 'emlak-3' ? '/property-1.webp' : listingImages[exampleListings.indexOf(x)]} alt=""/><strong>{x.title}</strong><small>{x.price}</small></a>)}</div></section>
      <a className="property-return" href="/?category=emlak#featured"><ArrowLeft size={17}/> Emlak ilanlarına dön</a>
    </main>
    <dialog ref={gallery} className="property-lightbox" onKeyDown={e => {if(e.key === 'ArrowRight') move(1); if(e.key === 'ArrowLeft') move(-1)}}>
      <button className="lightbox-close" onClick={() => gallery.current?.close()} aria-label="Kapat"><X/></button>
      <img src={photos[photo]} alt={'Fotoğraf ' + (photo+1)}/>
      <div><button onClick={() => move(-1)} aria-label="Önceki fotoğraf"><ChevronLeft/></button><span>{photo+1} / {photos.length}</span><button onClick={() => move(1)} aria-label="Sonraki fotoğraf"><ChevronRight/></button></div>
    </dialog>
  </div></DetailFrame>
}
