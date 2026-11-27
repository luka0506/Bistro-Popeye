import { useState, useEffect } from 'react'
import { Home, Utensils, Bell, Phone, MapPin, Clock3, ArrowRight, Smartphone } from 'lucide-react'
const tabs = [{name:'Početna',icon:Home},{name:'Dnevna ponuda',icon:Utensils},{name:'Novosti',icon:Bell},{name:'Kontakt',icon:Phone}]
interface BeforeInstallPromptEvent extends Event { prompt: () => Promise<void> }
export default function App(){
 const [tab,setTab]=useState('Početna')
 const [install,setInstall]=useState<BeforeInstallPromptEvent|null>(null)
 useEffect(()=>{const handler=(e:Event)=>{e.preventDefault();setInstall(e as BeforeInstallPromptEvent)};window.addEventListener('beforeinstallprompt',handler);return()=>window.removeEventListener('beforeinstallprompt',handler)},[])
 const go=(name:string)=>{setTab(name);window.scrollTo(0,0)}
 return <div className="app"><header><img src="/popeye-logo.png" alt="Bistro Popeye"/><div><strong>Bistro Popeye</strong><small>Rijeka</small></div></header><main>
 {tab==='Početna'&&<><section className="hero"><span className="kicker">BISTRO POPEYE</span><h1>Što je danas<br/>za marendu?</h1><p>Provjeri dnevnu ponudu i novosti iz našeg bistroa.</p><button onClick={()=>go('Dnevna ponuda')}>Dnevna ponuda <ArrowRight size={19}/></button></section><h2>Brzi pristup</h2><div className="tiles"><button onClick={()=>go('Dnevna ponuda')}><Utensils/>Marende</button><button onClick={()=>go('Novosti')}><Bell/>Novosti</button><button onClick={()=>go('Kontakt')}><Phone/>Kontakt</button></div><section className="panel"><h2><Smartphone size={20}/> Popeye na tvom mobitelu</h2>{install?<button onClick={async()=>{await install.prompt();setInstall(null)}}>Instaliraj aplikaciju</button>:<p>U izborniku preglednika odaberi dodavanje na početni zaslon.</p>}</section></>}
 {tab==='Dnevna ponuda'&&<><h1>Dnevna ponuda</h1><section className="panel"><Utensils/><h2>Marende</h2><p>Dnevni jelovnik još nije objavljen u aplikaciji.</p><a href="tel:+38551650150">Nazovi za današnju ponudu</a></section></>}
 {tab==='Novosti'&&<><h1>Novosti i akcije</h1><section className="panel"><Bell/><h2>Prati naše novosti</h2><p>Trenutačno nema objavljenih novosti.</p></section></>}
 {tab==='Kontakt'&&<><h1>Kontakt</h1><section className="panel"><h2><MapPin size={20}/> Adresa</h2><p>Zvonimirova 20a, Rijeka</p><a href="https://www.google.com/maps/search/?api=1&query=Bistro+Popeye+Zvonimirova+20a+Rijeka" target="_blank" rel="noreferrer">Otvori kartu</a></section><section className="panel"><h2><Clock3 size={20}/> Radno vrijeme kuhinje</h2><p>09:30 – 21:00</p><p>Dostava radnim danom: 09:30 – 15:00</p></section><section className="panel"><h2><Phone size={20}/> Telefon</h2><a href="tel:+38551650150">051 / 650-150</a></section></>}
 </main><nav aria-label="Glavna navigacija">{tabs.map(({name,icon:Icon})=><button key={name} className={tab===name?'active':''} aria-current={tab===name?'page':undefined} onClick={()=>go(name)}><Icon size={23}/><span>{name}</span></button>)}</nav></div>
}
