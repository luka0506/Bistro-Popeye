import { useState } from 'react'
import { ArrowDown, ArrowRight, Clock3, MapPin, Menu as MenuIcon, Phone, Smartphone, X } from 'lucide-react'

const categories = ['Sve', 'Predjela', 'Glavna jela', 'Burgeri', 'Salate', 'Deserti']
const dishes = [
  { name: 'Hrskavi zalogaji', category: 'Predjela', description: 'Zlatno pečeni zalogaji, umak kuće i svježi limun.', price: '7,50 €', tag: 'Za dijeljenje', image: 'photo-1547592180-85f173990554' },
  { name: 'Popeye burger', category: 'Burgeri', description: 'Sočna pljeskavica, hrskava salata, rajčica i umak kuće.', price: '12,00 €', tag: 'Favorit kuće', image: 'photo-1568901346375-23c9450c58cd' },
  { name: 'Zeleni tanjur', category: 'Glavna jela', description: 'Sezonsko povrće, žitarice i svježi začini.', price: '11,50 €', tag: 'Svježe', image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'Piletina s grilla', category: 'Glavna jela', description: 'Marinirana piletina, prilog dana i salata.', price: '13,50 €', tag: '', image: 'photo-1532550907401-a500c9a57435' },
  { name: 'Salata iz vrta', category: 'Salate', description: 'Hrskavo sezonsko povrće, sjemenke i lagani dressing.', price: '9,00 €', tag: 'Vegetarijansko', image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'Slatki trenutak', category: 'Deserti', description: 'Domaći desert dana — pitajte nas što se danas peče.', price: '6,00 €', tag: 'Domaće', image: 'photo-1563805042-7684c019e1cb' },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('Sve')
  const [menuOpen, setMenuOpen] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)

  // Chrome and other supporting browsers expose the native install prompt.
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    setInstallPrompt(event as BeforeInstallPromptEvent)
  }, { once: true })

  const filteredDishes = activeCategory === 'Sve' ? dishes : dishes.filter((dish) => dish.category === activeCategory)
  const install = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    setInstallPrompt(null)
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#pocetna" aria-label="Bistro Popeye, početna">
          <span className="brand-mark">P<span>·</span></span>
          <span className="brand-name">BISTRO<br /><b>POPEYE</b></span>
        </a>
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Zatvori izbornik' : 'Otvori izbornik'}>
          {menuOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a onClick={() => setMenuOpen(false)} href="#pocetna">Početna</a>
          <a onClick={() => setMenuOpen(false)} href="#jelovnik">Jelovnik</a>
          <a onClick={() => setMenuOpen(false)} href="#o-nama">O nama</a>
          <a onClick={() => setMenuOpen(false)} href="#kontakt">Kontakt</a>
          <a className="nav-cta" onClick={() => setMenuOpen(false)} href="#kontakt">Pronađi nas <ArrowRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="pocetna">
          <div className="hero-image" role="img" aria-label="Ugodan stol za ručak" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> DOBRO DOŠLI ZA STOL</div>
            <h1>Dobro jelo.<br /><em>Dobro društvo.</em></h1>
            <p>Mjesto za predah, omiljene okuse i još jednu priču za stolom.</p>
            <div className="hero-actions">
              <a className="button button-lime" href="#jelovnik">Istraži jelovnik <ArrowDown size={16} /></a>
              <a className="text-link light-link" href="#kontakt">Gdje smo? <ArrowRight size={15} /></a>
            </div>
          </div>
          <div className="hero-note"><span>01</span> SVJEŽE PRIPREMLJENO, S LJUBAVLJU</div>
        </section>

        <section className="intro section-wrap" id="o-nama">
          <div className="intro-label"><span className="eyebrow"><span /> BISTRO POPEYE</span><p>Dobri okusi<br />okupljaju ljude.</p></div>
          <div className="intro-copy"><p>Navratite na ručak, ostanite na još jednom zalogaju. U Bistrou Popeye vjerujemo da se najbolji trenuci događaju oko stola — uz jednostavnu, ukusnu hranu i dobro društvo.</p><a className="text-link" href="#kontakt">Upoznaj nas <ArrowRight size={15} /></a></div>
          <div className="intro-stamp" aria-hidden="true">DOBRO<br />JELO<br /><b>•</b><br />DOBAR<br />DAN</div>
        </section>

        <section className="menu-section" id="jelovnik">
          <div className="section-wrap">
            <div className="section-heading">
              <div><span className="eyebrow"><span /> S OKUSOM</span><h2>Naš jelovnik<span>.</span></h2></div>
              <p>Od prvog zalogaja do posljednje mrvice — pronađi nešto po svom guštu.</p>
            </div>
            <div className="category-list" role="tablist" aria-label="Kategorije jelovnika">
              {categories.map((category) => <button key={category} className={activeCategory === category ? 'category active' : 'category'} onClick={() => setActiveCategory(category)} role="tab" aria-selected={activeCategory === category}>{category}</button>)}
            </div>
            <div className="dish-grid">
              {filteredDishes.map((dish) => <article className="dish-card" key={dish.name}>
                <div className="dish-image" style={{ backgroundImage: `url(https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=800&q=80)` }}>
                  {dish.tag && <span className="dish-tag">{dish.tag}</span>}
                </div>
                <div className="dish-info"><div className="dish-title"><h3>{dish.name}</h3><span>{dish.price}</span></div><p>{dish.description}</p></div>
              </article>)}
            </div>
            <p className="menu-note">Napomena: prikazane stavke i cijene su ogledni sadržaj za prvu verziju aplikacije.</p>
          </div>
        </section>

        <section className="visit section-wrap" id="kontakt">
          <div className="visit-copy"><span className="eyebrow"><span /> NAVRATI</span><h2>Čekamo te<br /><em>za stolom.</em></h2><p>Planiraš posjet? Javi nam se ili pogledaj lokaciju na karti.</p>
            <div className="visit-details"><div><MapPin size={19} /><span><b>Adresa</b><br />Dodajte adresu bistroa</span></div><div><Clock3 size={19} /><span><b>Radno vrijeme</b><br />Ažurirajte radno vrijeme</span></div><div><Phone size={19} /><span><b>Telefon</b><br />Dodajte kontakt broj</span></div></div>
            <a className="button button-dark" href="https://maps.google.com" target="_blank" rel="noreferrer">Otvori kartu <ArrowRight size={16} /></a>
          </div>
          <div className="visit-photo" role="img" aria-label="Posluženo jelo za stolom"><div className="photo-caption"><span>POPEYE</span><b>Mjesto za tvoje<br />najdraže ljude.</b></div></div>
        </section>

        <section className="install-banner">
          <div className="install-icon"><Smartphone size={25} /></div><div><span className="eyebrow light">UVIJEK PRI RUCI</span><h2>Popeye, gdje god bio.</h2><p>Dodaj aplikaciju na početni zaslon i pronađi nas jednim dodirom.</p></div>
          {installPrompt ? <button className="button button-lime" onClick={install}>Instaliraj aplikaciju <ArrowRight size={16} /></button> : <span className="install-hint">iPhone: Dijeli <b>↑</b> → Dodaj na početni zaslon</span>}
        </section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#pocetna"><span className="brand-mark">P<span>·</span></span><span className="brand-name">BISTRO<br /><b>POPEYE</b></span></a><p>Dobro jelo. Dobro društvo.</p><a href="#pocetna" className="back-top">Natrag na vrh ↑</a><small>© {new Date().getFullYear()} Bistro Popeye</small></footer>
    </>
  )
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
}

export default App
