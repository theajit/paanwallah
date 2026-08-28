import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Camera, Leaf, MapPin, Menu, ShoppingBag, Sparkles, X } from 'lucide-react'
import './styles.css'

const paans = [
  { name: 'Banarasi Meetha', note: 'The crowd favourite', price: '₹80', image: '/paan-banarasi.png', ingredients: ['Gulkand', 'Saunf', 'Cherry'] },
  { name: 'Fire Paan', note: 'A little theatre', price: '₹120', image: '/paan-fire.png', ingredients: ['Clove', 'Mint', 'Magic'] },
  { name: 'Chocolate Paan', note: 'Dessert, but desi', price: '₹110', image: '/paan-chocolate.png', ingredients: ['Cocoa', 'Nuts', 'Gulkand'] },
  { name: 'Royal Silver', note: 'Made for celebrations', price: '₹180', image: '/paan-silver.png', ingredients: ['Kesar', 'Dry fruit', 'Varq'] },
]

function PaanIcon({ tone = 'lime' }) {
  return <div className={`paan-icon ${tone}`}><span className="vein"/><span className="filling">✦</span></div>
}

function App() {
  const [open, setOpen] = useState(false)
  return <main>
    <header className="nav-wrap">
      <a className="brand logo-brand" href="#top" aria-label="Paanwallah home"><img src="/paanwallah-logo.png" alt="Paanwallah" /></a>
      <nav className={open ? 'nav open' : 'nav'}>
        <a href="#menu" onClick={() => setOpen(false)}>The Menu</a>
        <a href="#story" onClick={() => setOpen(false)}>Our Story</a>
        <a href="#visit" onClick={() => setOpen(false)}>Find Us</a>
        <a className="order-small" href="#menu" onClick={() => setOpen(false)}>Order Now <ArrowUpRight size={16}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="sun sun-one"/><div className="sun sun-two"/>
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={15}/> The new taste of an old tradition</div>
        <h1>Fresh. Filmy.<br/><em>Full of flavour.</em></h1>
        <p>Handcrafted paan with a modern twist—made fresh, served with swagger, and impossible to forget.</p>
        <div className="hero-actions">
          <a href="#menu" className="button primary">Explore the menu <ArrowUpRight size={18}/></a>
          <a href="#visit" className="text-link"><MapPin size={18}/> Find a Paanwallah</a>
        </div>
        <div className="rating"><div className="faces">😋 🤩 😍</div><strong>4.9</strong><span>loved by 10,000+ paan fans</span></div>
      </div>
      <div className="hero-art logo-hero" aria-label="Paanwallah logo">
        <div className="burst">100%<br/><span>fresh</span></div>
        <img src="/paanwallah-logo.png" alt="Paanwallah — handcrafted paan" />
        <div className="stamp">MADE WITH<br/><strong>♥ & MASTI</strong></div>
      </div>
      <div className="marquee"><div>FRESHLY FOLDED ✦ DESI AT HEART ✦ MADE WITH MASTI ✦ FRESHLY FOLDED ✦ DESI AT HEART ✦ MADE WITH MASTI ✦</div></div>
    </section>

    <section className="menu-section" id="menu">
      <div className="section-heading">
        <div><span className="kicker">The good stuff</span><h2>Pick your <em>paan</em></h2></div>
        <p>Classic recipes, cheeky twists, and the freshest leaves in town. There’s a fold for every mood.</p>
      </div>
      <div className="paan-grid">
        {paans.map((p, i) => <article className="paan-card" key={p.name}>
          <span className="card-no">0{i + 1}</span><div className="paan-photo"><img src={p.image} alt={p.name} loading="lazy" /></div>
          <span className="note">{p.note}</span><h3>{p.name}</h3>
          <div className="ingredients">{p.ingredients.map(x => <span key={x}>{x}</span>)}</div>
          <div className="card-foot"><strong>{p.price}</strong><button aria-label={`Add ${p.name}`}><ShoppingBag size={17}/> Add</button></div>
        </article>)}
      </div>
      <a className="button dark" href="#visit">See full menu <ArrowUpRight size={18}/></a>
    </section>

    <section className="story" id="story">
      <div className="story-art"><div className="giant-leaf"><Leaf size={135} strokeWidth={1}/><span>since<br/><strong>2024</strong></span></div></div>
      <div className="story-copy"><span className="kicker">Ek paan ho jaaye?</span><h2>Old-school soul.<br/><em>New-school style.</em></h2><p>Paan has always been more than a mouth freshener. It’s a ritual, a conversation starter, and the perfect end to a great meal.</p><p>We’re keeping that magic alive—with premium ingredients, spotless counters, and flavours your dadi never saw coming.</p><div className="values"><div><strong>01</strong><span>Fresh leaves<br/>every day</span></div><div><strong>02</strong><span>Hygienically<br/>handcrafted</span></div><div><strong>03</strong><span>Big flavour,<br/>zero tobacco</span></div></div></div>
    </section>

    <section className="visit" id="visit">
      <div className="visit-inner"><span className="kicker">Come say hello</span><h2>Your next favourite paan<br/>is just around the corner.</h2><a className="button cream" href="https://maps.google.com" target="_blank" rel="noreferrer">Find your nearest store <MapPin size={18}/></a></div>
      <div className="city-scroll"><i>✦</i><span>DHENKANAL</span><i>✦</i></div>
    </section>

    <footer><a className="brand logo-brand footer-logo" href="#top"><img src="/paanwallah-logo.png" alt="Paanwallah" /></a><p>Tradition, folded fresh.</p><div className="social"><a href="#" aria-label="Instagram"><Camera size={20}/></a><span>© 2026 Paanwallah</span></div></footer>
  </main>
}

createRoot(document.getElementById('root')).render(<App />)
