import { CATEGORIES, ICONS, PRIMARY, SHOP, categoryOf, itemsIn, money, productImage } from '../data'
import type { Product } from '../data'

function Tag({ p }: { p: Product }) {
  const cat = categoryOf(p.category)
  const Icon = ICONS[cat.icon]
  const img = productImage(p)
  return (
    <article className="tag">
      <div className="tag-media" style={{ '--tint': cat.bg } as React.CSSProperties}>
        {img ? (
          <img src={img} alt={`${p.name} tattoo design`} loading="lazy" />
        ) : (
          <Icon size={72} weight="duotone" color={cat.heart} aria-hidden="true" />
        )}
        {p.badge && <span className="badge">{p.badge}</span>}
      </div>
      <div className="tag-top">
        <h3>{p.name}</h3>
        <span className="price">{money(p)}</span>
      </div>
      <p className="tag-desc">{p.description}</p>
      <p className="tag-specs">{p.specs}</p>
      <div className="tag-meta">
        <span className="code">{p.code}</span>
        <span>{p.size}</span>
      </div>
      <a className="btn btn-block" href={PRIMARY.href} target="_blank" rel="noreferrer">
        {SHOP.orderVerb} {p.code} on {PRIMARY.name}
      </a>
    </article>
  )
}

export default function Catalog({ category }: { category?: string }) {
  const active = CATEGORIES.find((c) => c.id === category)
  const shown = active ? [active] : CATEGORIES

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{active ? active.name : 'Designs'}</h1>
        <p>{active ? active.blurb : 'Every design has a code. Note it down and send it to us when you book.'}</p>
      </div>

      <nav className="filters" aria-label="Filter by category">
        <a className="chip" href="#/catalog" aria-current={!active ? 'true' : undefined}>All</a>
        {CATEGORIES.map((c) => (
          <a
            key={c.id}
            className="chip"
            href={`#/catalog/${c.id}`}
            aria-current={active?.id === c.id ? 'true' : undefined}
          >
            <span className="dot" style={{ '--dot': c.petal } as React.CSSProperties} />
            {c.name}
          </a>
        ))}
      </nav>

      {shown.map((c) => {
        const Icon = ICONS[c.icon]
        return (
          <section key={c.id} className="cat-section" aria-labelledby={`cat-${c.id}`}>
            <div className="cat-head">
              <span className="swatch swatch-sm" style={{ '--swatch-bg': c.bg } as React.CSSProperties}>
                <Icon size={24} weight="duotone" color={c.heart} aria-hidden="true" />
              </span>
              <div>
                <h2 id={`cat-${c.id}`}>{c.name}</h2>
                <p>{c.blurb}</p>
              </div>
            </div>
            <div className="grid">
              {itemsIn(c.id).map((p) => <Tag key={p.id} p={p} />)}
            </div>
          </section>
        )
      })}

      <section className="custom-cta" aria-labelledby="custom-title">
        <h2 id="custom-title">Have your own idea?</h2>
        <p>
          Send us your reference, placement and size on {PRIMARY.name}. We will draw it up and
          quote it before you commit.
        </p>
        <a className="btn" href={PRIMARY.href} target="_blank" rel="noreferrer">
          Request a custom design on {PRIMARY.name}
        </a>
      </section>
      <div style={{ height: 72 }} />
    </div>
  )
}
