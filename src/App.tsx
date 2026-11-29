import { useEffect, useState } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import './App.css'
import { CHANNELS, PRIMARY, SHOP } from './data'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'

type Route =
  | { name: 'home' }
  | { name: 'catalog'; category?: string }
  | { name: 'contact' }

function parseHash(): Route {
  const [, page, sub] = window.location.hash.replace(/^#/, '').split('/')
  if (page === 'catalog') return { name: 'catalog', category: sub || undefined }
  if (page === 'contact') return { name: 'contact' }
  return { name: 'home' }
}

function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash)
  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

const NAV = [
  { name: 'home', href: '#/', label: 'Home' },
  { name: 'catalog', href: '#/catalog', label: 'Designs' },
  { name: 'contact', href: '#/contact', label: 'Contact' },
] as const

export default function App() {
  const route = useHashRoute()

  useEffect(() => {
    document.title = `${SHOP.name} | ${SHOP.tagline}`
  }, [])

  const skip = (e: React.MouseEvent) => {
    e.preventDefault() // keep the hash free for routing
    const main = document.getElementById('main')
    main?.focus()
    main?.scrollIntoView()
  }

  return (
    <>
      <a className="skip-link" href="#main" onClick={skip}>Skip to content</a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#/" aria-label={`${SHOP.name}, home`}>
            <span className="brand-name">{SHOP.shortName}</span>
            <span className="brand-sub">{SHOP.descriptor}</span>
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <a
                key={n.name}
                className="nav-link"
                href={n.href}
                aria-current={route.name === n.name ? 'page' : undefined}
              >
                {n.label}
              </a>
            ))}
            <a className="btn header-cta" href={PRIMARY.href} target="_blank" rel="noreferrer">
              {SHOP.orderVerb} on {PRIMARY.name}
            </a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        {route.name === 'home' && <Home />}
        {route.name === 'catalog' && <Catalog category={route.category} />}
        {route.name === 'contact' && <Contact />}
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <h3>{SHOP.name}</h3>
              <p>{SHOP.tagline}</p>
              <p style={{ marginTop: 10 }}>{SHOP.locations[0].address}</p>
            </div>
            <div>
              <h3>Hours</h3>
              <dl className="hours">
                {SHOP.locations[0].hours.map((h) => (
                  <div key={h.days} style={{ display: 'contents' }}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>Get in touch</h3>
              <ul className="footer-links">
                {CHANNELS.map((c) => (
                  <li key={c.id}>
                    <a href={c.href} target="_blank" rel="noreferrer">
                      {c.name} <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="copyright">© {new Date().getFullYear()} {SHOP.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}