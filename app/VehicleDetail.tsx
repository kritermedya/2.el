'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Calculator, ChevronLeft, ChevronRight, Fuel, Gauge, Heart, MapPin, MessageCircle, Phone, Palette, Settings2, Search, Plus, UserRound, CarFront } from 'lucide-react'
import { content } from './content'
import './vehicle-detail.css'

const photos = [1,2,3,4,5,6].map(n => '/bmw-' + n + '.webp')
const parts = [
  { name: 'Ön tampon', d: 'M60 36 Q110 13 160 36 L161 55 Q110 43 59 55 Z' },
  { name: 'Kaput', d: 'M60 59 Q110 47 160 59 L154 111 Q110 102 66 111 Z' },
  { name: 'Sol ön çamurluk', d: 'M59 60 L66 112 L75 132 L58 133 L52 94 Z' },
  { name: 'Sağ ön çamurluk', d: 'M161 60 L154 112 L145 132 L162 133 L168 94 Z' },
  { name: 'Sol ön kapı', d: 'M58 139 L76 133 L80 211 L58 218 Z' },
  { name: 'Sağ ön kapı', d: 'M162 139 L144 133 L140 211 L162 218 Z' },
  { name: 'Sol arka kapı', d: 'M58 223 L80 216 L77 283 L58 291 Z' },
  { name: 'Sağ arka kapı', d: 'M162 223 L140 216 L143 283 L162 291 Z' },
  { name: 'Bagaj kapağı', d: 'M77 300 Q110 312 143 300 L155 337 Q110 348 65 337 Z' },
  { name: 'Arka tampon', d: 'M64 343 Q110 354 156 343 L156 357 Q110 370 64 357 Z' },
]
const changed = new Set(['Kaput', 'Sol ön kapı'])
const painted = new Set(['Ön tampon', 'Sol ön çamurluk'])
const similar = [
  ['BMW 520i M Sport','2020','3.100.000 TL',2],
  ['BMW 520i Luxury','2021','3.190.000 TL',6],
  ['BMW 530i M Sport','2022','3.790.000 TL',5],
  ['BMW 520i','2019','2.850.000 TL',1],
] as const

export default function VehicleDetail() {
  const [photo, setPhoto] = useState(0)
  const [favorite, setFavorite] = useState(false)
  const [selected, setSelected] = useState('Kaput')
  const [phone, setPhone] = useState(false)
  const [message, setMessage] = useState(false)
  const [sent, setSent] = useState(false)
  const [body, setBody] = useState('')
  const [price, setPrice] = useState(3250000)
  const [insurance, setInsurance] = useState(45000)
  const [tax, setTax] = useState(18000)
  const [maintenance, setMaintenance] = useState(15000)
  const [costOpen, setCostOpen] = useState(false)
  const money = (n: number) => new Intl.NumberFormat('tr-TR').format(n) + ' TL'
  const move = (step: number) => setPhoto(i => (i + step + photos.length) % photos.length)
  const status = changed.has(selected) ? 'Değişen' : painted.has(selected) ? 'Boyalı' : 'Orijinal'

  return <div className="vehicle-page">
    <header className="vehicle-header">
      <div className="vehicle-header-inner">
        <a href="/" className="vehicle-logo" aria-label="2. El ana sayfa"><img src={content.logo} alt="2.el"/></a>
        <form action="/" className="vehicle-search"><Search size={18}/><input name="q" aria-label="İlan ara" placeholder="Marka, model veya ilan ara"/></form>
        <a href="/#featured"><CarFront size={20}/> <span>Kategoriler</span></a>
        <button onClick={() => setFavorite(!favorite)} aria-label="Favori durumunu değiştir"><Heart size={21} fill={favorite ? '#ffc900' : 'none'}/> <span>Favorilerim</span></button>
        <a className="vehicle-post" href="/"><Plus size={20}/> İlan Ver</a>
      </div>
    </header>
    <main className="vehicle-shell">
      <nav className="vehicle-crumb" aria-label="Sayfa yolu"><a href="/">Anasayfa</a> / <a href="/#featured">Vasıta</a> / <a href="/#featured">Otomobil</a> / <strong>BMW</strong></nav>
      <div className="vehicle-grid">
        <div className="vehicle-main">
          <div className="vehicle-photo">
            <img src={photos[photo]} alt={'BMW 520i M Sport galeri fotoğrafı ' + (photo + 1)}/>
            <button className="vehicle-prev" onClick={() => move(-1)} aria-label="Önceki fotoğraf"><ChevronLeft/></button>
            <button className="vehicle-next" onClick={() => move(1)} aria-label="Sonraki fotoğraf"><ChevronRight/></button>
            <span>{photo + 1} / {photos.length}</span>
          </div>
          <div className="vehicle-thumbs">{photos.map((src, i) => <button key={src} aria-label={'Fotoğraf ' + (i + 1)} aria-pressed={photo === i} onClick={() => setPhoto(i)}><img src={src} alt=""/></button>)}</div>
          <section className="vehicle-card"><h2>Araç Özellikleri</h2>
            <div className="vehicle-specs">
              {[[Gauge,'Kilometre','48.500 km'],[Settings2,'Vites','Otomatik'],[Fuel,'Yakıt Tipi','Benzin'],[Palette,'Renk','Beyaz'],[CarFront,'Model Yılı','2021']].map(([Icon,label,value]) => {
                const Symbol = Icon as typeof Gauge
                return <div key={String(label)}><Symbol size={19}/><span>{String(label)}</span><strong>{String(value)}</strong></div>
              })}
            </div>
          </section>
          <section className="vehicle-card"><h2>Boya ve Değişen Parça</h2><p className="vehicle-muted">Demo ekspertiz şeması · Parçalara dokunarak durumu görüntüleyin.</p>
            <div className="vehicle-inspection">
              <svg viewBox="0 0 220 390" role="img" aria-label="Araç üstten görünüm parça şeması">
                <path d="M57 36 Q110 8 163 36 L171 91 165 150 166 292 159 359 Q110 378 61 359 L54 292 55 150 49 91Z" fill="#dfe6ef" stroke="#65748a" strokeWidth="2"/>
                <path d="M77 117 Q110 105 143 117 L139 145 Q110 135 81 145Z M82 151 Q110 140 138 151 L138 210 140 280 Q110 294 80 280 L82 210Z M80 284 Q110 295 140 284 L143 296 Q110 312 77 296Z" fill="#526984" stroke="#9eafc4"/>
                {parts.map(part => <path key={part.name} d={part.d} fill={changed.has(part.name) ? '#ef7975' : painted.has(part.name) ? '#f5c34e' : '#cbd9e9'} stroke={selected === part.name ? '#122e59' : '#7d8da2'} strokeWidth={selected === part.name ? 3 : 1.3} onClick={() => setSelected(part.name)} style={{cursor:'pointer'}}/>)}
              </svg>
              <div><div className="vehicle-legend"><span><i className="original"/> Orijinal</span><span><i className="painted"/> Boyalı</span><span><i className="changed"/> Değişen</span></div>
                <p><strong>{selected}</strong> · {status}</p>
                <div className="vehicle-parts">{parts.map(part => <button key={part.name} aria-pressed={selected === part.name} onClick={() => setSelected(part.name)}>{part.name}</button>)}</div>
              </div>
            </div>
          </section>
          <section className="vehicle-card"><h2>İlan Açıklaması</h2><p>2021 model BMW 520i M Sport. Otomatik vites, benzinli, beyaz renk. Araç bilgileri ve ekspertiz işaretleri demo amaçlıdır.</p></section>
        </div>
        <aside className="vehicle-card vehicle-summary">
          <div className="vehicle-summary-top"><span className="vehicle-tag">Vasıta</span><button aria-label="Favoriye ekle" aria-pressed={favorite} onClick={() => setFavorite(!favorite)}><Heart fill={favorite ? '#ffc900' : 'none'}/></button></div>
          <h1>BMW 520i M Sport</h1><p className="vehicle-muted">2021 · Otomatik · Benzin</p>
          <strong className="vehicle-price">3.250.000 TL</strong>
          <p className="vehicle-location"><MapPin size={19}/> Ankara, Çankaya</p>
          <div className="vehicle-seller"><span><UserRound size={26}/></span><div><strong>Mert Kaya <BadgeCheck size={17} color="#1674dd"/></strong><small>Bireysel Satıcı · Demo</small></div></div>
          <button className="vehicle-primary" onClick={() => setPhone(!phone)}><Phone size={19}/> {phone ? 'Telefonu gizle' : 'Telefonu Göster'}</button>
          {phone && <p role="status">Demo telefon · 05** *** ** **</p>}
          <button className="vehicle-secondary" onClick={() => setMessage(!message)}><MessageCircle size={19}/> Mesaj Gönder</button>
          {message && <form className="vehicle-message" onSubmit={e => {e.preventDefault();setSent(true)}}><textarea required value={body} onChange={e => setBody(e.target.value)} placeholder="Mesajınızı yazın"/><button className="vehicle-primary">Demo mesajını hazırla</button>{sent && <small role="status">Mesaj hazır. Demo nedeniyle gönderilmedi.</small>}</form>}
          <button className="vehicle-secondary" onClick={() => setCostOpen(!costOpen)} aria-expanded={costOpen}><Calculator size={19}/> Gerçek Maliyet Hesapla</button>
          {costOpen && <div className="vehicle-cost">
            {([['Araç bedeli',price,setPrice],['Yıllık sigorta ve kasko',insurance,setInsurance],['Yıllık MTV',tax,setTax],['Yıllık bakım',maintenance,setMaintenance]] as const).map(([label,value,set]) => <label key={label}>{label} (TL)<input type="number" min="0" value={value} onChange={e => set(Math.max(0, Number(e.target.value)))}/></label>)}
            <strong>İlk yıl toplamı · {money(price + insurance + tax + maintenance)}</strong><small>Tutarlar tahminidir, düzenleyebilirsiniz.</small>
          </div>}
          <a className="vehicle-secondary" href="/?compare=oto-1#featured">Karşılaştır <ArrowRight size={18}/></a>
        </aside>
      </div>
      <section className="vehicle-similar"><h2>Benzer İlanlar</h2><div>{similar.map(([name,year,amount,img],i) => <a href="/#featured" key={i}><img src={photos[img-1]} alt=""/><span><strong>{name}</strong><small>{year} · Benzin · Otomatik</small><b>{amount}</b></span></a>)}</div></section>
      <a className="vehicle-return" href="/#featured"><ArrowLeft size={17}/> İlanlara dön</a>
    </main>
  </div>
}
