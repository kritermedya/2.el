'use client'
import {useState,useRef,useEffect} from 'react'
import {Building2,House,Layers,BedDouble,Maximize,Flame,Check,KeyRound,Compass,Heart,ArrowLeftRight,Printer,Share2,ChevronLeft,ChevronRight,Gauge,Palette,Calendar,Fuel,Settings2,Settings,MapPin,Tag,Phone,MessageCircle,UserRound,Calculator,ShieldCheck,Paintbrush,FileText,Star,X,Maximize2} from 'lucide-react'
import {listingImages} from './content'
import {exampleListings} from './example-listings'
import DetailFrame from './DetailFrame'
import './vehicle-detail.css'

const tabs=['İlan Detayı','Özellikler','Konum','Bina Bilgileri','Kredi Hesapla','Görüşmeler']
const icons=[FileText,Settings,MapPin,Building2,Calculator,MessageCircle]
export default function PropertyDetail({item}:{item:typeof exampleListings[number]}){
 const {id,title,price,location,specs}=item
 const featured=id==='emlak-3'
 const [rooms,area,deal]=specs.split(' · ')
 const place=featured?'Ankara · Çankaya · Oran':location
 const kind=title.includes('Villa')?'Villa':title.includes('Müstakil')?'Müstakil Konut':'Daire'
 const photos=featured?['/property-1.webp','/property-2.webp','/property-3.webp']:[listingImages[exampleListings.findIndex(x=>x.id===id)]]
 const unknown='Belirtilmedi'
 const facts=[['Brüt Alan',area],['Bina Yaşı',featured?'5':unknown],['Net Alan',featured?'145 m²':unknown],['Kat Sayısı',featured?'12':unknown],['Oda Sayısı',rooms],['Isıtma',featured?'Merkezi':unknown],['Bulunduğu Kat',featured?'4. Kat':unknown],['Tapu Durumu',featured?'Kat Mülkiyetli':unknown]]
 const symbols=[House,Calendar,Maximize,Layers,BedDouble,Flame,Building2,FileText]
 const features=featured?['Şehir manzarası','Kapalı otopark','Asansör','Balkon','Açık mutfak','2 banyo','Site içinde','Krediye uygun']:[kind,rooms,area,deal]
 const related=exampleListings.filter(x=>x.category==='emlak'&&x.id!==id).sort((a,b)=>Number(b.location.startsWith(location.split(' · ')[0]))-Number(a.location.startsWith(location.split(' · ')[0]))).slice(0,4)
 const [principal,setPrincipal]=useState(Math.min(3000000,Number(price.replace(/\D/g,''))*.6))
 const [rate,setRate]=useState(3),[months,setMonths]=useState(120)
 const r=rate/100
 const monthly=r?principal*r/(1-Math.pow(1+r,-months)):principal/months
 const money=(n:number)=>n.toLocaleString('tr-TR',{maximumFractionDigits:0})+' TL'
 const panel=useRef<HTMLDivElement>(null)
 function loan(){choose(4);requestAnimationFrame(()=>panel.current?.scrollIntoView({block:'start'}))}
 const [photo,setPhoto]=useState(0),[tab,choose]=useState(0),[fav,save]=useState(false),[note,notify]=useState('')

 const gallery=useRef<HTMLDialogElement>(null),message=useRef<HTMLDialogElement>(null)
 useEffect(()=>{try{save(localStorage.getItem('fav-'+id)==='1')}catch{}},[id])
 const arrows=photos.length>1&&<><button aria-label="Önceki fotoğraf" onClick={()=>setPhoto((photo+photos.length-1)%photos.length)}><ChevronLeft/></button><button aria-label="Sonraki fotoğraf" onClick={()=>setPhoto((photo+1)%photos.length)}><ChevronRight/></button></>

 return <DetailFrame><main className="av estate">
 <style>{`
 .estate .estloc,.estate .estlink,.esthigh span{display:flex;align-items:center;gap:7px}
 .estate .estloc{margin-top:6px;color:#47617d}
 .estate .estlink{padding:16px 12px;background:#e2f1ff;border-radius:13px;width:100%;margin-top:12px;font-weight:600}
 .estate .estlink+ .estlink{background:#fff4cb}
 .estlink svg:last-child{margin-left:auto}
 .estate .avbottom,#similar{scroll-margin-top:230px}
 .esthigh{padding:16px;background:linear-gradient(#fff6d4,white 48%)}
 .esthigh>div,.eststrip,.estloan,#similar>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
 .esthigh span{font-size:12px}
 .eststrip,#similar>div{grid-template-columns:repeat(4,minmax(0,1fr))}
 .eststrip{grid-column:1/-1;padding:16px;margin:0}
 .eststrip>div{display:grid;grid-template-columns:34px 1fr;align-items:center}
 .eststrip svg{grid-row:span 2;color:#bd8800}
 .estloan{grid-template-columns:repeat(3,minmax(0,1fr))}
 .estloan input{min-width:0}
 #similar{margin-top:22px}
 #similar a{padding:10px}
 #similar img{width:100%;aspect-ratio:1.9;object-fit:cover;border-radius:9px;margin-bottom:9px}
 #similar p{color:#235684;margin-top:4px}
 @media(min-width:1051px){.estate .avgrid aside{grid-row:1/5}.estate .avmedia{max-height:330px}}
 @media(max-width:1050px){.estate .estlink{margin:0}.estate .avprice{grid-row:span 2}}
 @media(max-width:700px){.estate .eststrip,#similar>div{grid-template-columns:repeat(2,minmax(0,1fr))}.estloan{grid-template-columns:1fr}.estate .avgrid .avbottom>section{width:100%}.estate .avtabs{justify-content:flex-start}}
 `}</style>
 <nav><a href="/">Ana sayfa</a> › <a href="/emlak">Emlak İlanları</a> › {kind} › {deal} › {place}</nav>
 <div className="avgrid"><div className="avtop"><div><h1>{title}</h1><div className="estloc"><MapPin size={17}/>{place} · İlan no {id}</div></div>
 <div className="avtools"><button aria-pressed={fav} onClick={()=>{try{localStorage.setItem('fav-'+id,fav?'0':'1')}catch{}save(!fav)}}><Heart fill={fav?'#ffca12':'none'}/>{fav?'Favoride':'Favorilere ekle'}</button><a href={'/?compare='+id}><ArrowLeftRight/>Kıyasla</a><button onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);notify('Bağlantı kopyalandı.')}catch{notify(window.location.href)}}}><Share2/>Paylaş</button><button onClick={()=>window.print()}><Printer/>Yazdır</button></div></div>
 <section className="avbox avmedia"><div className="avpic"><img src={photos[photo]} alt={title}/>{arrows}<button className="avzoom" aria-label="Büyüt" onClick={()=>gallery.current?.showModal()}><Maximize2/></button><small>{photo+1} / {photos.length}</small></div>
 {photos.length>1&&<div className="avthumb">{photos.map((src,i)=><button key={src} aria-pressed={photo===i} onClick={()=>setPhoto(i)}><img src={src} alt={'Fotoğraf '+(i+1)}/></button>)}</div>}</section>
 <section className="avbox avfacts"><h2><Building2/>Temel Bilgiler</h2><dl>{facts.map(([key,val],i)=>{const Icon=symbols[i];return <div key={key}><Icon/><dt>{key}</dt><dd>{val}</dd></div>})}</dl></section>
 <aside><section className="avbox avprice"><div className="avseller"><img src="/seller-demo.webp" alt=""/><div><b>Mert Kaya</b><small>Bireysel satıcı · Demo profil</small></div></div><strong>{price}</strong><p><MapPin/>{location}</p><p><Tag/>İlan no · {id}</p><button className="yellow" onClick={()=>notify('Örnek ilan için telefon numarası bulunmuyor.')}><Phone/>Telefonu Göster</button><button onClick={()=>message.current?.showModal()}><MessageCircle/>Mesaj Gönder</button></section>
<button className="estlink" onClick={loan}><Calculator/>Konut Kredisi Hesapla<ChevronRight/></button>
 <a className="estlink" href="#similar"><House/>Benzer İlanlar<ChevronRight/></a><small role="status">{note}</small></aside>
 <div className="avbox avtabs">{tabs.map((t,i)=>{const Icon=icons[i];return <button key={t} aria-pressed={tab===i} onClick={()=>choose(i)}><Icon/>{t}</button>})}</div>

 <div ref={panel} className="avbottom">
 {tab===0&&<>
 <section className="avbox avdesc"><h2>Açıklama</h2><p>{featured?'Çankaya Oran’da, beş yıllık binanın dördüncü katında yer alan 3+1 daire şehir manzaralıdır. Net 145 m² kullanım alanına sahip dairede açık mutfak, balkon ve iki banyo bulunuyor.':place+' konumundaki '+rooms+' '+kind.toLocaleLowerCase('tr')+' brüt '+area+' alana sahip. Satış fiyatı '+price+'.'}</p></section>
 <section className="avbox esthigh"><h2><Star fill="#ffca09" color="#ffca09"/>Öne Çıkan Özellikler</h2><div>{features.slice(0,6).map(x=><span key={x}><Check size={17} color="#168356"/>{x}</span>)}</div></section>
 <section className="avbox eststrip">{[['Kullanım Durumu',featured?'Boş':unknown],['Aidat',unknown],['Yapı Tipi',unknown],['Cephe',unknown]].map(([k,val],i)=>{const Icon=[KeyRound,Tag,Building2,Compass][i];return <div key={k}><Icon/><small>{k}</small><b>{val}</b></div>})}</section></>}
 {tab===1&&<section className="avbox avdesc"><h2>Özellikler</h2>{features.map(x=><span key={x}>{x}</span>)}</section>}
 {tab===2&&<section className="avbox avdesc"><h2>{place}</h2><a target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place.split(' · ').reverse().join(', '))}>Bölgeyi haritada aç ↗</a></section>}
 {tab===3&&<section className="avbox avdesc"><h2>Bina Bilgileri</h2>{[1,3,5,6,7].map(i=><p key={i}>{facts[i].join(' · ')}</p>)}</section>}
 {tab===4&&<section className="avbox avdesc"><h2>Konut Kredisi Hesapla</h2><div className="estloan"><label>Kredi tutarı (TL)<input type="number" min="1" value={principal||''} onChange={e=>setPrincipal(+e.target.value)}/></label><label>Aylık faiz (%)<input type="number" min="0" step=".01" value={rate} onChange={e=>setRate(+e.target.value)}/></label><label>Vade (ay)<input type="number" min="1" max="360" value={months||''} onChange={e=>setMonths(+e.target.value)}/></label></div>
 {principal>0&&rate>=0&&Number.isInteger(months)&&months>0&&months<=360&&Number.isFinite(monthly)?<><b>Aylık taksit {money(monthly)} · Toplam ödeme {money(monthly*months)}</b><p>Örnek hesaplamadır. Masraf ve sigortalar dahil değildir.</p></>:<p>Geçerli bir tutar, faiz ve 1–360 ay arasında vade girin.</p>}</section>}
 {tab===5&&<section className="avbox avdesc"><h2>Görüşmeler</h2><button onClick={()=>message.current?.showModal()}>Mesaj taslağı oluştur</button></section>}
 </div></div>
 <section id="similar"><h2>Benzer İlanlar</h2><div>{related.map(x=><a className="avbox" key={x.id} href={'/ilan/'+x.id}><img alt="" src={listingImages[exampleListings.indexOf(x)]}/><b>{x.title}</b><p>{x.price}</p></a>)}</div></section>
 <dialog ref={gallery} className="avlarge"><div className="avpic"><img src={photos[photo]} alt={title}/>{arrows}<button className="avzoom" aria-label="Kapat" onClick={()=>gallery.current?.close()}><X/></button></div></dialog>
 <dialog ref={message}><h2>Mesaj taslağı</h2><p>Demo ilanına mesaj gönderilemez.</p><textarea aria-label="Mesaj" placeholder="Mesajınız"/><button onClick={()=>message.current?.close()}>Kapat</button></dialog>
 </main></DetailFrame>
}
