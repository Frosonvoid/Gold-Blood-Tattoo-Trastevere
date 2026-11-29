import { Clock, Lightning } from '@phosphor-icons/react'
import { CATEGORIES, ICONS, PRIMARY, SHOP, itemsIn } from '../data'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{SHOP.tagline}</h1>
            <p className="hero-sub">
              Pick a design, send us its code on {PRIMARY.name}, and we will set up your session.
              Flash, fine line, blackwork and colour, all in Trastevere.
            </p>
            <div className="hero-actions">
              <a className="btn" href={PRIMARY.href} target="_blank" rel="noreferrer">
                {SHOP.orderVerb} on {PRIMARY.name}
              </a>
              <a className="btn btn-ghost" href="#/catalog">Browse designs</a>
            </div>
            <p className="hero-hours">
              <Clock size={20} weight="bold" aria-hidden="true" />
              {SHOP.hoursLine}
            </p>
          </div>
          <div className="hero-art">
            {SHOP.logo ? (
              <img className="hero-logo" src={SHOP.logo} alt={`${SHOP.name} logo`} />
            ) : (
              <div className="hero-arch" role="img" aria-label={`${SHOP.name} emblem`}>
                <Lightning size={96} weight="fill" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="section-title">Browse by category</h2>
          <div className="cat-list">
            {CATEGORIES.map((c) => {
              const Icon = ICONS[c.icon]
              const n = itemsIn(c.id).length
              return (
                <a
                  key={c.id}
                  className="cat-row"
                  href={`#/catalog/${c.id}`}
                  style={{ '--row-bg': c.bg } as React.CSSProperties}
                >
                  <span className="swatch" style={{ '--swatch-bg': c.bg } as React.CSSProperties}>
                    <Icon size={28} weight="duotone" color={c.heart} aria-hidden="true" />
                  </span>
                  <span>
                    <h3>{c.name}</h3>
                    <p>{c.blurb}</p>
                  </span>
                  <span className="cat-count">{n} {n === 1 ? 'design' : 'designs'}</span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="section-title">How to order</h2>
          <ol className="steps">
            <li className="step">
              <h3>Pick a design</h3>
              <p>Browse the catalog and note the item code, like <span className="code">FL-01</span>.</p>
            </li>
            <li className="step">
              <h3>Send us a message</h3>
              <p>
                DM us on {PRIMARY.name} with the code, your preferred date, placement and size.
                Walk-ins are fine too.
              </p>
            </li>
            <li className="step">
              <h3>Confirm and pay</h3>
              <p>We confirm the total and your time slot. A deposit locks it in and comes off the final price.</p>
            </li>
          </ol>
        </div>
      </section>
    </>
  )
}
