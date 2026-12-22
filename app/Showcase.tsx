'use client'
import {useEffect,useState,useRef} from 'react'
import {MessageCircle, Search, X} from 'lucide-react'
import SiteHeader from './SiteHeader'
import {groups,subcategory,urgent} from './catalog'
import {exampleListings} from './example-listings'
import {listingImages} from './content'
import {readProvince,provinces} from './location'
import './showcase.css'

type Fields=Record<string,string>
const digits=(s:string)=>Number(s.replace(/\D/g,''))
const norm=(s:string)=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')
const rows=exampleListings.map((x,i)=>{
 const [city,district]=x.location.split(' · ')
 const [first,second,last]=x.specs.split(' · ')
 const car=x.category==='oto'
 const brand=car?x.title.split(' ')[0]:''
 const known=brand && !['1.6','Otomatik'].includes(brand)
 const data:Fields={city,district,type:subcategory(x),price:String(digits(x.price)),rooms:car?'':first,area:car?'':String(digits(second)),deal:car?'':last,
 year:car?first:'',km:car?String(digits(last)):'',gear:car?second:'',brand:known?brand:'',model:known?x.title.slice(brand.length+1):'',
 home:x.title.includes('Villa')?'Villa':x.title.includes('Müstakil')?'Müstakil Ev':'Daire',
 neighborhood:x.id==='emlak-3'?'Oran':'',fuel:car?(['oto-3','oto-6','oto-9'].includes(x.id)?'Dizel':'Benzin'):'',currency:'TL'}
 return {...x,data,image:listingImages[i]}
})
export default function Showcase({kind}:{kind:'oto'|'emlak'}){
 const car=kind==='oto', title=car?'Oto':'Emlak'
 const [mobile,setMobile]=useState(false),[navy,setNavy]=useState(false)
 const [fields,set]=useState<Fields>({}),[active,apply]=useState<Fields>({})
 const [error,warn]=useState('')
 const [sort,order]=useState('')
 const dialog=useRef<HTMLDialogElement>(null)
 const pool=rows.filter(x=>x.category===kind)
 function search(f:Fields){
  for(const key of ['price','year','km','area']){
   if(f[key+'Max'] && Number(f[key+'Min'])>Number(f[key+'Max'])){warn('Alt sınır üst sınırdan büyük olamaz.');return}
  }
  warn('');set(f);apply(f)
 }
 useEffect(()=>{search({city:readProvince(),type:new URLSearchParams(window.location.search).get('type')||''})},[])
 const results=pool.filter(x=>Object.entries(active).every(([key,value])=>{
  if(!value)return true
  if(key==='q'){
   const hay=norm([x.title,x.location,x.specs,x.id,...Object.values(x.data)].join(' '))
   return norm(value).split(/\s+/).every(word=>hay.includes(word))
  }
  if(key.endsWith('Min'))return +x.data[key.slice(0,-3)]>=+value
  if(key.endsWith('Max'))return +x.data[key.slice(0,-3)]<=+value
  return x.data[key]===value
 }))
 if(sort)results.sort((a,b)=>(+a.data.price- +b.data.price)*(sort==='asc'?1:-1))
 function field(key:string,label:string,options?:string[]){
  const change=(value:string)=>{
    const next={...fields,[key]:value}
    if(key==='city')next.district=next.neighborhood=''
    if(key==='district')next.neighborhood=''
    if(key==='brand')next.model=''
    set(next)
  }
  const source=pool.filter(x=>key==='model'?(!fields.brand||fields.brand===x.data.brand):key==='district'||key==='neighborhood'?(!fields.city||fields.city===x.data.city)&&(key!=='neighborhood'||!fields.district||fields.district===x.data.district):true)
  const values=options||Array.from(new Set(source.map(x=>x.data[key]).filter(Boolean)))
  return <label>{label}{/Min$|Max$/.test(key)?<input type="number" min="0" placeholder="—" value={fields[key]||''} onChange={e=>change(e.target.value)}/>:<select value={fields[key]||''} onChange={e=>change(e.target.value)}><option value="">Tümü</option>{values.map(v=><option key={v}>{v}</option>)}</select>}</label>
 }
 const group=groups.find(g=>g.id===kind)!
 return <div className="site" data-theme={navy?'navy':'yellow'}>
 <SiteHeader mobile={mobile} setMobile={setMobile} navyTheme={navy} setNavyTheme={setNavy} category={kind} browse={id=>window.location.assign('/?category='+id)} open={id=>window.location.assign('/?panel='+id)} onSearch={q=>search({q,city:active.city})} onLocationChange={city=>search({city})}/>
 <main className="showcase">
 <aside>{[group,...groups.filter(g=>g.id!==kind)].map(g=><details key={g.id} open={g.id===kind}>
 <summary><g.Icon size={19}/>{g.label}</summary>
 <button onClick={()=>g.id===kind?search({city:active.city}):window.location.assign('/'+g.id)}>Tüm {g.label} İlanları</button>
 {g.items.map(name=><button key={name} aria-pressed={active.type===name} onClick={()=>g.id===kind?search({type:name,city:active.city}):window.location.assign('/'+g.id+'?type='+encodeURIComponent(name))}>{name}<small>{rows.filter(x=>subcategory(x)===name&&(!active.city||active.city===x.data.city)).length}</small></button>)}
 </details>)}</aside>
 <div className="show-body">
 <div className="show-top"><h1>{title} İlanları</h1><button onClick={()=>dialog.current?.showModal()}><MessageCircle size={19}/>Sen aradığını söyle</button></div>
 <form className="show-search" onSubmit={e=>{e.preventDefault();search(fields)}}>
 <input className="show-query" aria-label="İlan ara" placeholder={car?'Marka, model veya ilan no':'Kelime, konum veya ilan no'} value={fields.q||''} onChange={e=>set({...fields,q:e.target.value})}/>
 <div className="show-fields">
 {field('type',car?'Araç türü':'Kategori',group.items)}
 {car?<>{field('brand','Marka')}{field('model','Model')}{field('yearMin','Min. yıl')}{field('yearMax','Maks. yıl')}{field('fuel','Yakıt')}{field('gear','Vites',['Otomatik','Manuel'])}</>:<>{field('deal','İlan türü',['Satılık','Kiralık','Günlük Kiralık'])}{field('home','Konut tipi')}{field('rooms','Oda sayısı')}{field('neighborhood','Mahalle')}</>}
 {field('city','İl',provinces)}{field('district','İlçe')}{field('priceMin','Min. fiyat')}{field('priceMax','Maks. fiyat')}{field('currency','Para birimi',['TL','USD','EUR'])}
 </div>
 <details><summary>Daha fazla seçenek</summary><div className="show-fields">{car?<>{field('kmMin','Min. km')}{field('kmMax','Maks. km')}</>:<>{field('areaMin','Min. m²')}{field('areaMax','Maks. m²')}</>}</div></details>
 {error&&<p role="alert">{error}</p>}
 <div className="show-buttons"><button type="button" onClick={()=>search({})}>Temizle</button><button className="yellow"><Search size={17}/>Ara</button></div>
 </form>
 <div className="show-top"><h2 aria-live="polite">{active.type||title} Vitrini · {results.length} örnek ilan</h2><select aria-label="Sıralama" value={sort} onChange={e=>order(e.target.value)}><option value="">Vitrin sırası</option><option value="asc">Önce düşük fiyat</option><option value="desc">Önce yüksek fiyat</option></select></div>
 <div className="show-grid">{results.map(x=><a key={x.id} href={'/ilan/'+x.id+'/'}><img src={x.image} alt=""/>{urgent.has(x.id)&&<span className="urgent-label">ACİL</span>}<b>{x.title}</b><strong>{x.price}</strong><small>{x.location}</small></a>)}</div>
 {!results.length&&<p>Bu ölçütlere uygun örnek ilan bulunamadı. <button onClick={()=>search({})}>Filtreleri temizle</button></p>}
 </div>
 <dialog ref={dialog} aria-label="Sen aradığını söyle"><button className="close" aria-label="Kapat" onClick={()=>dialog.current?.close()}><X/></button><h2>Sen aradığını söyle</h2><form className="show-buttons" onSubmit={e=>{e.preventDefault();search({city:active.city,q:String(new FormData(e.currentTarget).get('q'))});dialog.current?.close()}}><input name="q" required placeholder={car?'BMW otomatik':'Ankara 3+1'} aria-label="Aradığın özellikler"/><button className="yellow">Bul</button></form></dialog>
 </main></div>
}
