import { ArrowUpRight, MapPin } from '@phosphor-icons/react'
import { CHANNELS, ICONS, SHOP, mapsUrl } from '../data'

export default function Contact() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Contact</h1>
        <p>The fastest way to book is {CHANNELS[0].name}. Here is every way to reach us and where to find the studio.</p>
      </div>

      <div className="contact-grid">
        <section aria-labelledby="channels-title">
          <h2 className="col-title" id="channels-title">Ways to reach us</h2>
          <ul className="channels">
            {CHANNELS.map((c, i) => {
              const Icon = ICONS[c.icon]
              const primary = i === 0
              return (
                <li key={c.id} className={`channel${primary ? ' is-primary' : ''}`}>
                  <div className="channel-top">
                    <Icon size={26} weight="duotone" aria-hidden="true" />
                    <h3>{c.name}</h3>
                    {primary && <span className="rank">Preferred</span>}
                  </div>
                  <p className="handle">{c.handle}</p>
                  <dl>
                    <dt>Best for</dt>
                    <dd>{c.bestFor}</dd>
                    <dt>Reply time</dt>
                    <dd>{c.reply}</dd>
                  </dl>
                  <a className="btn" href={c.href} target="_blank" rel="noreferrer">
                    {c.action} <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="visit-title">
          <h2 className="col-title" id="visit-title">Visit the studio</h2>
          {SHOP.locations.map((l) => (
            <div className="location" key={l.title}>
              <h3>{l.title}</h3>
              <address>{l.address}</address>
              <p className="muted">{l.detail}</p>
              <a className="map-link" href={mapsUrl(l.mapQuery)} target="_blank" rel="noreferrer">
                <MapPin size={18} weight="fill" aria-hidden="true" /> Get directions on Google Maps
              </a>
              <dl className="hours">
                {l.hours.map((h) => (
                  <div key={h.days} style={{ display: 'contents' }}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}

          <div className="notes">
            <h3>Good to know</h3>
            <ul>
              {SHOP.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
