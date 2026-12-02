import { useEffect, useState } from 'react'
import { CHANNELS, SHOP, bookingHref } from './data'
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
  { name: 'home', href: '#/', label: 'NOUVEAUTÉS' },
  { name: 'catalog', href: '#/catalog', label: 'CATALOGUE' },
  { name: 'catalog-flash', href: '#/catalog/flash', label: 'FLASH' },
  { name: 'contact', href: '#/contact', label: 'CONTACT' },
] as const

export default function App() {
  const route = useHashRoute()
  const [newsletterOpen, setNewsletterOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    document.title = `${SHOP.name} — ${SHOP.tagline}`
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <div className="flex min-h-screen flex-col bg-bone-white text-obsidian">
      {/* 1. Announcement Marquee Bar */}
      <div className="w-full overflow-hidden bg-obsidian py-[3px] text-bone-white">
        <div className="animate-marquee">
          {[...SHOP.marqueeItems, ...SHOP.marqueeItems].map((item, i) => (
            <span
              key={i}
              className="mx-8 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.023em]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Main Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-obsidian bg-bone-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#/"
            aria-label={`${SHOP.name}, home`}
            className="text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian no-underline"
          >
            {SHOP.shortName}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-[25px] md:flex">
            {NAV.map((n) => {
              const isCurrent =
                (n.name === 'home' && route.name === 'home') ||
                (n.name === 'catalog' && route.name === 'catalog' && !route.category) ||
                (n.name === 'catalog-flash' &&
                  route.name === 'catalog' &&
                  route.category === 'flash') ||
                (n.name === 'contact' && route.name === 'contact')

              return (
                <a
                  key={n.name}
                  href={n.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded-[40px] px-3 py-1 text-[13px] font-medium uppercase tracking-[0.058em] text-obsidian no-underline transition-colors ${
                    isCurrent
                      ? 'border border-obsidian'
                      : 'border border-transparent hover:opacity-60'
                  }`}
                >
                  {n.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setSubscribed(false)
                setNewsletterOpen(true)
              }}
              className="hidden cursor-pointer bg-transparent text-[11px] font-medium uppercase tracking-[0.08em] text-charcoal hover:underline sm:inline-block"
            >
              CLUB
            </button>
            <a
              href={bookingHref()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[50px] border border-obsidian bg-obsidian px-5 py-2 text-[12px] font-medium uppercase tracking-[0.058em] text-bone-white no-underline transition-colors hover:bg-bone-white hover:text-obsidian"
            >
              BOOK SESSION
            </a>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <nav
          aria-label="Mobile"
          className="no-scrollbar flex items-center justify-center gap-5 overflow-x-auto border-t border-obsidian/15 px-4 py-2.5 md:hidden"
        >
          {NAV.map((n) => (
            <a
              key={n.name}
              href={n.href}
              className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.06em] text-obsidian no-underline"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main id="main" className="flex-1">
        {route.name === 'home' && <Home onOpenClub={() => setNewsletterOpen(true)} />}
        {route.name === 'catalog' && <Catalog category={route.category} />}
        {route.name === 'contact' && <Contact />}
      </main>

      {/* Editorial Footer */}
      <footer className="mt-[35px] border-t border-obsidian bg-vellum-cream">
        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <p className="text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian">
                {SHOP.shortName}
              </p>
              <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.047em] text-dahlen-rust">
                {SHOP.descriptor}
              </p>
              <p className="mt-3 text-[12px] leading-[1.6] text-charcoal">
                {SHOP.locations[0].address}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-pewter">
                HOURS
              </p>
              <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian">
                {SHOP.hoursLine}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-pewter">
                CHANNELS
              </p>
              <ul className="mt-2 space-y-1.5">
                {CHANNELS.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian no-underline hover:underline"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-pewter">
                  STUDIO ARCHIVE
                </p>
                <p className="mt-2 text-[12px] text-charcoal">
                  Flash drops & guest artist dates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubscribed(false)
                  setNewsletterOpen(true)
                }}
                className="mt-4 cursor-pointer rounded-[50px] border border-obsidian bg-transparent px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.058em] text-obsidian transition-colors hover:bg-obsidian hover:text-bone-white"
              >
                JOIN CLUB
              </button>
            </div>
          </div>
        </div>

        {/* Bottom-of-page Studio Notice Bar */}
        <div className="w-full bg-obsidian px-5 py-2.5 text-bone-white sm:px-8">
          <div className="mx-auto max-w-[1400px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.033em]">
              © {new Date().getFullYear()} {SHOP.name.toUpperCase()} — ALL RIGHTS RESERVED · 18+ VALID ID REQUIRED FOR ALL SESSIONS.
            </p>
          </div>
        </div>
      </footer>

      {/* Newsletter / Flash Club Modal */}
      {newsletterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="club-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/50 p-4"
        >
          <div className="w-full max-w-md bg-bone-white">
            <div className="flex items-center justify-between border-b border-obsidian px-6 py-4">
              <span
                id="club-modal-title"
                className="text-[14px] font-bold uppercase tracking-[0.064em] text-dahlen-rust"
              >
                GOLD BLOOD CLUB®
              </span>
              <button
                type="button"
                onClick={() => setNewsletterOpen(false)}
                aria-label="Close modal"
                className="cursor-pointer bg-transparent text-[14px] font-medium uppercase text-obsidian"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-[18px] font-medium uppercase leading-[1.3] tracking-[0.028em] text-obsidian">
                RECEIVE FLASH RELEASES & GUEST SPOT ANNOUNCEMENTS
              </p>

              {subscribed ? (
                <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.047em] text-charcoal">
                  THANK YOU — YOU ARE ON THE STUDIO LIST.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-6 flex items-end gap-4">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="YOUR EMAIL ADDRESS"
                    className="w-full border-0 border-b border-obsidian bg-transparent px-[15px] py-2 text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian placeholder:text-pewter focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer bg-transparent pb-2 text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian hover:underline"
                  >
                    VALIDER
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}