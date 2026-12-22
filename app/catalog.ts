import {House,CarFront} from 'lucide-react'
import {exampleListings} from './example-listings'
const groups = [
  {id:'emlak',label:'Emlak',Icon:House,items:['Konut','İş Yeri','Arsa','Konut Projeleri','Bina','Devre Mülk','Turistik Tesis']},
  {id:'oto',label:'Vasıta',Icon:CarFront,items:['Otomobil','Arazi, SUV & Pickup','Elektrikli Araçlar','Motosiklet','Minivan & Panelvan','Ticari Araçlar','Kiralık Araçlar','Deniz Araçları','Hasarlı Araçlar','Klasik Araçlar','Karavan','Tarım Araçları']}
]
function subcategory(item: typeof exampleListings[number]) {
  return item.category==='emlak' ? 'Konut' : item.id==='oto-6' ? 'Arazi, SUV & Pickup' : 'Otomobil'
}
const urgent = new Set(['oto-2','emlak-2','oto-3','emlak-3','oto-8','emlak-9'])

export {groups,subcategory,urgent}
