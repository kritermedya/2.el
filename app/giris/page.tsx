'use client'
import {useState,useEffect} from 'react'
import {Store,Search,Eye,EyeOff,ArrowRight} from 'lucide-react'
import './login.css'

const accounts={
 seller:{name:'Mert Kaya',label:'Satıcı',email:'satici@2el.example',password:'Satici2026!'},
 buyer:{name:'Ece Demir',label:'Alıcı',email:'alici@2el.example',password:'Alici2026!'}
}
type Role=keyof typeof accounts
export default function Login(){
 const [role,select]=useState<Role>('seller'),[active,login]=useState<Role|null>(null)
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[show,toggle]=useState(false),[error,warn]=useState('')
 const key='2el-demo-role'
 useEffect(()=>{try{const value=sessionStorage.getItem(key);if(value==='seller'||value==='buyer')login(value)}catch{}},[])
 const user=accounts[active||role]
 function reset(value:Role){select(value);setEmail('');setPassword('');toggle(false);warn('')}
 function change(value:Role|null){
  try{if(value)sessionStorage.setItem(key,value);else sessionStorage.removeItem(key)
  login(value);reset(value||'seller')}catch{warn('Oturum açılamadı. Tarayıcı depolama iznini kontrol edin.')}
 }
 return <main className="signin">
 <section>
 <a href="/" aria-label="Ana sayfa"><img src="/header-brand.webp" alt="2.el.tr"/></a>
 {active?<><h1>Hoş geldin, {user.name}</h1><p>{user.label} demo hesabı · {user.email}</p>
 <a className="signin-primary" href={active==='seller'?'/?panel=sell':'/'}>{active==='seller'?'İlan ver':'İlanları keşfet'}<ArrowRight size={18}/></a>
 <button className="signin-link" onClick={()=>change(null)}>Çıkış yap</button></>:<>
 <h1>Giriş yap</h1>
 <div className="role-choice">{(['seller','buyer'] as const).map(k=><button key={k} aria-pressed={role===k} onClick={()=>reset(k)}>{k==='seller'?<Store size={19}/>:<Search size={19}/>}{accounts[k].label}</button>)}</div>
 <form onSubmit={e=>{e.preventDefault();if(email.trim().toLowerCase()===user.email&&password===user.password)change(role);else warn('E-posta veya şifre bu hesap türüyle eşleşmiyor.')}}>
 <label htmlFor="email">E-posta</label><input id="email" type="email" value={email} autoComplete="off" required onChange={e=>setEmail(e.target.value)}/>
 <label htmlFor="password">Şifre</label><div className="pass"><input id="password" type={show?'text':'password'} value={password} autoComplete="off" required onChange={e=>setPassword(e.target.value)}/><button type="button" aria-label={show?'Şifreyi gizle':'Şifreyi göster'} onClick={()=>toggle(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
 <button className="signin-primary">{user.label} olarak giriş yap <ArrowRight size={18}/></button>
 </form>
 <div className="demo-key"><b>Demo hesabı</b><p>{user.email} · {user.password}</p><button onClick={()=>{setEmail(user.email);setPassword(user.password);warn('')}}>Demo bilgilerini doldur</button></div>
 </>}
 {error&&<p role="alert">{error}</p>}
 <a className="signin-link" href="/">Ana sayfaya dön</a>
 </section></main>
}
