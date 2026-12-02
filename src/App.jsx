import { useEffect, useState } from 'react'

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Salone+Ferrara+barbiere%2C+Viale+Po%2C+5%2C+35030+Rubano+PD&query_place_id=ChIJ7TjUSL7ZfkcRBglV2I4yyE4'
const PHONE_DISPLAY = '049 634894'
const PHONE_TEL = 'tel:+39049634894'


const NAV = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#prezzi', label: 'Prezzi' },
  { href: '#faq', label: 'FAQ' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
]

const SERVICES = [
  { name: "Taglio uomo", desc: "Tagli precisi e veloci, dal classico al moderno." },
  { name: "Barba", desc: "Rasoio, contorno e cura della barba." },
  { name: "Taglio bambini", desc: "Taglio rapido e paziente anche per i più piccoli." },
  { name: "Tre barbieri, poca attesa", desc: "Prendi il numero e aspetti il tuo turno, senza prenotare." }
]

// Listino di ESEMPIO: prezzi finti, da confermare col cliente
const PREZZI = [
  { name: "Taglio", price: "da 14" },
  { name: "Barba", price: "da 10" },
  { name: "Taglio + barba", price: "da 22" },
  { name: "Bambini fino a 10 anni", price: "da 10" }
]

// FAQ di ESEMPIO: risposte da confermare col cliente
const FAQS = [
  { q: "Serve prenotare?", a: "No: prendi il numero all'ingresso e aspetti il tuo turno. In salone siamo in tre barbieri, quindi l'attesa è breve." },
  { q: "Quando siete aperti?", a: "Mercoledì, giovedì e venerdì mattina e pomeriggio, sabato fino alle 17. Lunedì e martedì siamo chiusi." },
  { q: "Accettate carte?", a: "Sì, accettiamo contanti e carte." },
  { q: "Dove siete?", a: "In Viale Po 5 a Sarmeola di Rubano: comodo da raggiungere, con parcheggio vicino." }
]

// Galleria: foto di esempio, da sostituire con le foto vere
const GALLERY = [
  { src: "./gallery/gallery-1.jpg", alt: "Il salone visto dall'ingresso" },
  { src: "./gallery/gallery-2.jpg", alt: "Poltrone e lavelli del salone" },
  { src: "./gallery/gallery-3.jpg", alt: "Le postazioni davanti allo specchio" }
]

function Badge() {
  return (
    <p className="rating">
      <strong>386</strong> recensioni su Google
    </p>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top">Salone Ferrara<span className="brand-sub"> Barbiere · Rubano</span></a>
      <nav className="nav-links">
        {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        <a className="btn btn-gold" href={PHONE_TEL}>Chiama</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-img" src="./hero.jpg" alt="Poltrone da barbiere davanti agli specchi del salone" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Barbiere · Sarmeola di Rubano</p>
        <h1>Taglio e barba senza appuntamento: <em>prendi il numeretto</em>.</h1>
        <Badge />
        <div className="hero-cta">
          <a className="btn btn-gold" href={PHONE_TEL}>Chiama</a>

          <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Trovaci su Google Maps</a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="servizi">
      <div className="section-head">
        <p className="eyebrow">Servizi</p>
        <h2>Cosa facciamo</h2>
      </div>
      <div className="grid">
        {SERVICES.map((s) => (
          <article className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Prices() {
  return (
    <section className="section" id="prezzi">
      <div className="section-head">
        <p className="eyebrow">Prezzi</p>
        <h2>Il listino</h2>
      </div>
      <div className="prezzi">
        {PREZZI.map((p) => (
          <div className="prezzo-row" key={p.name}>
            <span>{p.name}</span>
            <span className="prezzo-dots" aria-hidden="true" />
            <span className="prezzo-val">€ {p.price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section" id="faq">
      <div className="section-head">
        <p className="eyebrow">FAQ</p>
        <h2>Domande frequenti</h2>
      </div>
      <div className="faq">
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  const [open, setOpen] = useState(-1)
  const [visibili, setVisibili] = useState(6)
  useEffect(() => {
    const onKey = (e) => {
      if (open < 0) return
      if (e.key === 'Escape') setOpen(-1)
      else if (e.key === 'ArrowRight') setOpen((open + 1) % GALLERY.length)
      else if (e.key === 'ArrowLeft') setOpen((open + GALLERY.length - 1) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <section className="section" id="galleria">
      <div className="section-head">
        <p className="eyebrow">Galleria</p>
        <h2>Il salone</h2>
      </div>
      <div className="gallery-grid">
        {GALLERY.slice(0, visibili).map((g, i) => (
          <button key={g.src} className="gallery-item" onClick={() => setOpen(i)} aria-label={g.alt}>
            <img src={g.src} alt={g.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {visibili < GALLERY.length && (
        <div className="gallery-more">
          <button className="btn btn-ghost" onClick={() => setVisibili(v => v + 6)}>Mostra altre foto</button>
        </div>
      )}
      {open >= 0 && (
        <div className="lightbox" onClick={() => setOpen(-1)}>
          <button className="lightbox-close" aria-label="Chiudi" onClick={() => setOpen(-1)}>×</button>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>{GALLERY[open].alt}</p>
          <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Precedente" onClick={() => setOpen((open + GALLERY.length - 1) % GALLERY.length)}>‹</button>
            <button aria-label="Successiva" onClick={() => setOpen((open + 1) % GALLERY.length)}>›</button>
          </div>
        </div>
      )}
    </section>
  )
}

// Recensioni vere dalla scheda Google (4,5 / 386). Testi reali, nomi di battesimo.
const REVIEWS = [
  { name: "Giorgio", stars: 5, text: "Rapporto qualità prezzo eccezionale, in particolare Stefano molto attento ai dettagli! Consiglio vivamente!" },
  { name: "Alceo", stars: 5, text: "Bravi veloci e organizzati. In meno di un'ora io e il mio pupo eravamo già verso casa. Taglio come piace a noi, e prezzi che reputo onesti." },
  { name: "Andrea", stars: 5, text: "Ottimo rapporto qualità prezzo, veloci e professionali. Non devi prenotare: prendi il numero e aspetti il tuo turno, sono in tre barbieri perciò poca attesa." }
]

function Reviews() {
  return (
    <section className="section reviews" id="recensioni">
      <img className="tools-img" src="./gallery/gallery-3.jpg" alt="Le postazioni del salone davanti allo specchio" />
      <div className="reviews-text">
        <p className="eyebrow">Recensioni</p>
        <h2>386 recensioni su Google.<br/>Il turno arriva sempre.</h2>
        <p className="muted">Recensioni vere dei clienti, visibili sulla scheda Google del salone.</p>
        <span className="review-google">4,5 su Google · 386 recensioni</span>
        <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Leggi le recensioni</a>
      </div>
      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <figure className="review-card" key={r.name}>
            <span className="review-stars" aria-label={r.stars + ' stelle su 5'}>{'★'.repeat(r.stars)}<span className="dim">{'★'.repeat(5 - r.stars)}</span></span>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name} · recensione su Google</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contatti">
      <div className="section-head">
        <p className="eyebrow">Contatti</p>
        <h2>Vieni, chiamaci, taglia</h2>
      </div>
      <div className="grid contact-grid">
        <article className="card">
          <h3>Orari</h3>
          <p>Mer – Ven: 7.30 – 12.00 / 15.00 – 19.00<br/>Sab: 7.30 – 12.00 / 14.00 – 17.00<br/>Lun e Mar: chiuso</p>
        </article>
        <article className="card">
          <h3>Telefono</h3>
          <p><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>

          <p><a href={MAPS_URL} target="_blank" rel="noreferrer">Apri su Google Maps</a></p>
        </article>
        <article className="card">
          <h3>Dove siamo</h3>
          <p>Viale Po 5<br />35030 Sarmeola di Rubano (PD)</p>
        </article>
      </div>
      <div className="footer-cta">
        <p>Vieni, prendi il numeretto e aspetti il tuo turno: nessun appuntamento da prenotare.</p>
        <a className="btn btn-gold" href={PHONE_TEL}>Chiama</a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Prices />
        <Faq />
        <Reviews />
        <Contact />
      </main>
      <footer className="footer">
        <p>Salone Ferrara · Viale Po 5, 35030 Sarmeola di Rubano (PD) · <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
        <p>P.IVA e dati fiscali si aggiungono con il cliente · Sito demo</p>
      </footer>
    </>
  )
}
