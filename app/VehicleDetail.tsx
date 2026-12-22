'use client'
import {useState,useRef,useEffect} from 'react'
import {CarFront,Heart,ArrowLeftRight,Printer,Share2,ChevronLeft,ChevronRight,Gauge,Palette,Calendar,Fuel,Settings2,Settings,MapPin,Tag,Phone,MessageCircle,UserRound,Calculator,ShieldCheck,Paintbrush,FileText,Star,X,Maximize2} from 'lucide-react'
import {listingImages} from './content'
import {exampleListings} from './example-listings'
import DetailFrame from './DetailFrame'
import './vehicle-detail.css'
const pieces: [string,string,number,number][]=[
 ['Ön tampon','M83 44Q150 12 217 44L217 67Q150 48 83 67Z',150,45],
 ['Kaput','M84 74Q150 54 216 74L208 143Q150 128 92 143Z',150,102],
 ['Sol ön çamurluk','M74 65L74 145H18V120Q53 117 50 78Z',55,124],
 ['Sağ ön çamurluk','M226 65L226 145H282V120Q247 117 250 78Z',245,124],
 ['Sol ön kapı','M18 152H74V235H18Z',46,193],
 ['Sağ ön kapı','M226 152H282V235H226Z',254,193],
 ['Tavan','M101 191Q150 183 199 191V279Q150 286 101 279Z',150,235],
 ['Sol arka kapı','M18 242H74V323H39L18 293Z',46,278],
 ['Sağ arka kapı','M226 242H282V323H261L282 293Z',254,278],
 ['Sol arka çamurluk','M18 330H74V408L47 396Q51 358 18 355Z',55,350],
 ['Sağ arka çamurluk','M226 330H282V408L253 396Q249 358 282 355Z',245,350],
 ['Bagaj kapağı','M92 328Q150 340 208 328L216 393Q150 410 84 393Z',150,364],
 ['Arka tampon','M83 401Q150 419 217 401V426Q150 452 83 426Z',150,423]
]
const colors={'Orijinal':'#79d5b3','Boyalı':'#ffd15c','Lokal boyalı':'#87bfff','Değişen':'#ff9189','Bilinmiyor':'#dce3ec'}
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
 function condition(name:string):keyof typeof colors{
   if(!bmw||['Tavan','Sol arka çamurluk','Sağ arka çamurluk'].includes(name))return 'Bilinmiyor'
   return changed.has(name)?'Değişen':painted.has(name)?'Boyalı':'Orijinal'
 }
 const paint=<section className="avbox bodywork"><h2><Paintbrush/>Boya ve Değişen Parça</h2>
 <div className="paintkey">{Object.entries(colors).map(([name,color])=><span key={name}><i style={{background:color}}/>{name}</span>)}</div>
 <div className="partlayout"><div className="diagram">
 <svg viewBox="0 0 300 456" aria-label="Araç parça şeması" role="group">
 <text x="150" y="16" textAnchor="middle" fontSize="13" fill="#48607a">▲ ÖN</text>
 <path d="M91 150Q150 134 209 150L198 183Q150 175 102 183Z M102 287Q150 294 198 287L209 321Q150 333 91 321Z M83 158L94 190V279L83 311Z M217 158L206 190V279L217 311Z" fill="#415c78"/>
 {pieces.map(([name,d,x,y],i)=><g key={name} role="button" tabIndex={0} aria-label={name+' '+condition(name)} aria-pressed={name===selected} onClick={()=>setSelected(name)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelected(name)}}}>
 <path d={d} fill={colors[condition(name)]} stroke={selected===name?'#102f55':'#91a3b5'} strokeWidth={selected===name?4:1} strokeLinejoin="round"/>
 <text x={x} y={y+6} textAnchor="middle" fill="#102b49" fontWeight="700" fontSize="17">{i+1}</text></g>)}
 </svg><b aria-live="polite">{selected} · {condition(selected)}</b></div>
 <div className="partrows">{pieces.map(([name],i)=><button key={name} aria-pressed={name===selected} onClick={()=>setSelected(name)}><span>{i+1}</span>{name}<small><i style={{background:colors[condition(name)]}}/>{condition(name)}</small></button>)}</div></div>
 <p>{bmw?'Örnek parça verileri. ': 'Parça bilgileri paylaşılmamış. '}Tramer sorgusu yapılmadı.</p></section>
 return <DetailFrame><main className="av">
 <nav><a href="/">Ana sayfa</a> › <a href="/oto">Oto İlanları</a> › {title}</nav>
 <div className="avgrid"><div className="avtop"><CarFront size={36}/><div><h1>{title}</h1>{year} · {gear} · {fuel}</div>
 <div className="avtools"><button aria-pressed={fav} onClick={()=>{try{localStorage.setItem('fav-'+id,fav?'0':'1')}catch{}save(!fav)}}><Heart fill={fav?'#ffca12':'none'}/>{fav?'Favoride':'Favorilere ekle'}</button><a href={'/?compare='+id}><ArrowLeftRight/>Kıyasla</a><button onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);notify('Bağlantı kopyalandı.')}catch{notify(window.location.href)}}}><Share2/>Paylaş</button><button onClick={()=>window.print()}><Printer/>Yazdır</button></div></div>
 <section className="avbox avmedia"><div className="avpic"><img src={photos[photo]} alt={title}/>{arrows}<button className="avzoom" aria-label="Büyüt" onClick={()=>gallery.current?.showModal()}><Maximize2/></button><small>{photo+1} / {photos.length}</small></div>
 {photos.length>1&&<div className="avthumb">{photos.map((src,i)=><button key={src} aria-pressed={photo===i} onClick={()=>setPhoto(i)}><img src={src} alt={'Fotoğraf '+(i+1)}/></button>)}</div>}</section>
 <section className="avbox avfacts"><h2><CarFront/>Temel Bilgiler</h2><dl>{facts.map(([key,val],i)=>{const Icon=symbols[i];return <div key={key}><Icon/><dt>{key}</dt><dd>{val}</dd></div>})}</dl></section>
 <aside><section className="avbox avprice"><div className="avseller"><img src="/seller-demo.webp" alt=""/><div><b>Mert Kaya</b><small>Bireysel satıcı · Demo profil</small></div></div><strong>{price}</strong><p><MapPin/>{location}</p><p><Tag/>İlan no · {id}</p><button className="yellow" onClick={()=>notify('Örnek ilan için telefon numarası bulunmuyor.')}><Phone/>Telefonu Göster</button><button onClick={()=>message.current?.showModal()}><MessageCircle/>Mesaj Gönder</button></section>
<small role="status">{note}</small></aside>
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
