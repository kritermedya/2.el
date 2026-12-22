'use client'
import {useState,useRef,useEffect} from 'react'
import {CarFront,Heart,ArrowLeftRight,Printer,Share2,ChevronLeft,ChevronRight,Gauge,Palette,Calendar,Fuel,Settings2,Settings,MapPin,Tag,Phone,MessageCircle,UserRound,Calculator,ShieldCheck,Paintbrush,FileText,Star,X,Maximize2} from 'lucide-react'
import {listingImages} from './content'
import {exampleListings} from './example-listings'
import DetailFrame from './DetailFrame'
import './vehicle-detail.css'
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

const tabs=['İlan Detayı','Özellikler','Ekspertiz','Boya & Değişen','Maliyet Hesapla','Konum']
const icons=[FileText,Settings,ShieldCheck,Paintbrush,Calculator,MapPin]
export default function VehicleDetail({item}:{item:typeof exampleListings[number]}){
 const {id,title,price,location,specs}=item
 const bmw=id==='oto-1'
 const cover=listingImages[exampleListings.findIndex(x=>x.id===id)]
 const photos=bmw?[1,2,3,4,5,6].map(n=>'/bmw-'+n+'.webp'):[cover]
 const [year,gear,km]=specs.split(' · ')
 const fuel=['oto-3','oto-6','oto-9'].includes(id)?'Dizel':'Benzin'
 const type=id==='oto-6'?'SUV':'Sedan'
 const facts=[['Kilometre',km],['Renk',bmw?'Beyaz':'Belirtilmedi'],['Model yılı',year],['Kasa tipi',type],['Yakıt tipi',fuel],['Motor hacmi',id==='oto-2'?'1.600 cc':'Belirtilmedi'],['Vites',gear],['Çekiş','Belirtilmedi']]
 const symbols=[Gauge,Palette,Calendar,CarFront,Fuel,Settings,Settings2,CarFront]
 const [photo,setPhoto]=useState(0),[tab,choose]=useState(0),[fav,save]=useState(false),[note,notify]=useState(''),[selected,setSelected]=useState('Kaput')
 const [cost,setCost]=useState(['','',''])
 const gallery=useRef<HTMLDialogElement>(null),message=useRef<HTMLDialogElement>(null)
 useEffect(()=>{try{save(localStorage.getItem('fav-'+id)==='1')}catch{}},[id])
 const changed=new Set(bmw?['Kaput','Sol ön kapı']:[]), painted=new Set(bmw?['Ön tampon','Sol ön çamurluk']:[])
 const arrows=photos.length>1&&<><button aria-label="Önceki fotoğraf" onClick={()=>setPhoto((photo+photos.length-1)%photos.length)}><ChevronLeft/></button><button aria-label="Sonraki fotoğraf" onClick={()=>setPhoto((photo+1)%photos.length)}><ChevronRight/></button></>
 const paint=<section className="avbox avpaint"><h2>Boya ve Değişen Parça</h2><div><svg viewBox="0 0 220 390" role="img" aria-label="Araç üstten görünüm parça şeması">
                <path d="M57 36 Q110 8 163 36 L171 91 165 150 166 292 159 359 Q110 378 61 359 L54 292 55 150 49 91Z" fill="#dfe6ef" stroke="#65748a" strokeWidth="2"/>
                <path d="M77 117 Q110 105 143 117 L139 145 Q110 135 81 145Z M82 151 Q110 140 138 151 L138 210 140 280 Q110 294 80 280 L82 210Z M80 284 Q110 295 140 284 L143 296 Q110 312 77 296Z" fill="#526984" stroke="#9eafc4"/>
                {parts.map(part => <path key={part.name} d={part.d} fill={changed.has(part.name) ? '#ef7975' : painted.has(part.name) ? '#f5c34e' : '#cbd9e9'} stroke={selected === part.name ? '#122e59' : '#7d8da2'} strokeWidth={selected === part.name ? 3 : 1.3} onClick={() => setSelected(part.name)} style={{cursor:'pointer'}}/>)}
              </svg><div>{bmw?<><p>Boyalı · Ön tampon, sol ön çamurluk</p><p>Değişen · Kaput, sol ön kapı</p><b>{selected} · {changed.has(selected)?'Değişen':painted.has(selected)?'Boyalı':'Orijinal'}</b></>:<p>Parça bilgisi paylaşılmamış.</p>}<p>Tramer bilgisi yok.</p></div></div></section>
 return <DetailFrame><main className="av">
 <nav><a href="/">Ana sayfa</a> › <a href="/oto">Oto İlanları</a> › {title}</nav>
 <div className="avgrid"><div className="avtop"><CarFront size={36}/><div><h1>{title}</h1>{year} · {gear} · {fuel}</div>
 <div className="avtools"><button aria-pressed={fav} onClick={()=>{try{localStorage.setItem('fav-'+id,fav?'0':'1')}catch{}save(!fav)}}><Heart fill={fav?'#ffca12':'none'}/>{fav?'Favoride':'Favorilere ekle'}</button><a href={'/?compare='+id}><ArrowLeftRight/>Kıyasla</a><button onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);notify('Bağlantı kopyalandı.')}catch{notify(window.location.href)}}}><Share2/>Paylaş</button><button onClick={()=>window.print()}><Printer/>Yazdır</button></div></div>
 <section className="avbox avmedia"><div className="avpic"><img src={photos[photo]} alt={title}/>{arrows}<button className="avzoom" aria-label="Büyüt" onClick={()=>gallery.current?.showModal()}><Maximize2/></button><small>{photo+1} / {photos.length}</small></div>
 {photos.length>1&&<div className="avthumb">{photos.map((src,i)=><button key={src} aria-pressed={photo===i} onClick={()=>setPhoto(i)}><img src={src} alt={'Fotoğraf '+(i+1)}/></button>)}</div>}</section>
 <section className="avbox avfacts"><h2><CarFront/>Temel Bilgiler</h2><dl>{facts.map(([key,val],i)=>{const Icon=symbols[i];return <div key={key}><Icon/><dt>{key}</dt><dd>{val}</dd></div>})}</dl></section>
 <aside><section className="avbox avprice"><strong>{price}</strong><p><MapPin/>{location}</p><p><Tag/>İlan no · {id}</p><button className="yellow" onClick={()=>notify('Örnek ilan için telefon numarası bulunmuyor.')}><Phone/>Telefonu Göster</button><button onClick={()=>message.current?.showModal()}><MessageCircle/>Mesaj Gönder</button></section>
 <section className="avbox avseller"><UserRound/><div><b>Bireysel satıcı</b><p>Örnek ilan</p></div></section><small role="status">{note}</small></aside>
 <div className="avbox avtabs">{tabs.map((t,i)=>{const Icon=icons[i];return <button key={t} aria-pressed={tab===i} onClick={()=>choose(i)}><Icon/>{t}</button>})}</div>
 <div className="avbottom">
 {tab===0&&<section className="avbox avdesc"><h2>Açıklama</h2><p>{location} konumundaki {year} model {title}, {km} kullanımda. {gear} vitesli araç için istenen fiyat {price}.</p><h2><Star fill="#ffca12" color="#ffca12"/>Öne çıkan özellikler</h2>{[type,gear,fuel,...(bmw?['M Sport']:[])].map(x=><span key={x}>{x}</span>)}</section>}
 {(tab===0||tab===3)&&paint}
 {tab===1&&<section className="avbox avdesc"><h2>Araç özellikleri</h2>{facts.map(([k,v])=><p key={k}>{k} · {v}</p>)}</section>}
 {tab===2&&<section className="avbox avdesc"><h2>Ekspertiz</h2>Bu ilanda ekspertiz raporu paylaşılmamış.</section>}
 {tab===4&&<section className="avbox avdesc"><h2>Gerçek Maliyet</h2>{['Sigorta','Vergi','Bakım'].map((k,i)=><label key={k}>{k} (TL)<input type="number" min="0" value={cost[i]} onChange={e=>setCost(cost.map((v,j)=>i===j?e.target.value:v))}/></label>)}<h2>Toplam · {(Number(price.replace(/\D/g,''))+cost.reduce((a,v)=>a+Math.max(0,Number(v)),0)).toLocaleString('tr-TR')} TL</h2></section>}
 {tab===5&&<section className="avbox avdesc"><h2>{location}</h2><a href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(location.split(' · ').reverse().join(', '))} target="_blank" rel="noreferrer">İlçeyi haritada aç ↗</a></section>}
 </div></div>
 <dialog ref={gallery} className="avlarge"><div className="avpic"><img src={photos[photo]} alt={title}/>{arrows}<button className="avzoom" aria-label="Kapat" onClick={()=>gallery.current?.close()}><X/></button></div></dialog>
 <dialog ref={message}><h2>Mesaj taslağı</h2><p>Demo ilanına mesaj gönderilemez.</p><textarea aria-label="Mesaj" placeholder="Mesajınız"/><button onClick={()=>message.current?.close()}>Kapat</button></dialog>
 </main></DetailFrame>
}
