import { CATEGORIES, PRIMARY, bookingHref, itemsIn } from '../data'
import ProductCard from '../components/ProductCard'

export default function Catalog({ category }: { category?: string }) {
  const active = CATEGORIES.find((c) => c.id === category)
  const shown = active ? [active] : CATEGORIES

  return (
    <div className="pb-16">
      {/* Vellum Cream Collection Header Band */}
      <header className="w-full border-b border-obsidian bg-vellum-cream px-5 py-12 text-center sm:px-8">
        <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-charcoal">
          STUDIO ARCHIVE · ROMA
        </p>
        <h1 className="mt-2 text-[33px] font-bold uppercase leading-[1.15] tracking-[0.053em] text-obsidian">
          {active ? active.name : 'CATALOGUE'}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-[14px] leading-[1.5] text-charcoal">
          {active
            ? active.blurb
            : 'Select a design or studio service below. Choose your size inline and book directly.'}
        </p>
      </header>

      {/* Horizontal Swipeable Filter Pills */}
      <div className="mx-auto max-w-[1400px] px-5 pt-[30px] sm:px-8">
        <nav
          aria-label="Filter by category"
          className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <a
            href="#/catalog"
            aria-current={!active ? 'true' : undefined}
            className={`shrink-0 rounded-[50px] border border-obsidian px-5 py-2 text-[12px] font-medium uppercase tracking-[0.058em] no-underline transition-colors ${
              !active
                ? 'bg-obsidian text-bone-white'
                : 'bg-bone-white text-obsidian hover:bg-vellum-cream'
            }`}
          >
            TOUT
          </a>

          {CATEGORIES.map((c) => {
            const isCurrent = active?.id === c.id
            return (
              <a
                key={c.id}
                href={`#/catalog/${c.id}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`shrink-0 rounded-[50px] border border-obsidian px-5 py-2 text-[12px] font-medium uppercase tracking-[0.058em] no-underline transition-colors ${
                  isCurrent
                    ? 'bg-obsidian text-bone-white'
                    : 'bg-bone-white text-obsidian hover:bg-vellum-cream'
                }`}
              >
                {c.name}
              </a>
            )
          })}
        </nav>

        {/* 4-Column Product Grids */}
        <div className="mt-[30px] space-y-[35px]">
          {shown.map((c) => (
            <section key={c.id} aria-labelledby={`cat-${c.id}`}>
              <div className="mb-4 flex items-baseline justify-between border-b border-obsidian pb-3">
                <h2
                  id={`cat-${c.id}`}
                  className="text-[21px] font-bold uppercase tracking-[0.016em] text-obsidian"
                >
                  {c.name}
                </h2>
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-pewter">
                  {itemsIn(c.id).length} OPTIONS
                </span>
              </div>

              <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
                {itemsIn(c.id).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bespoke Commission Vellum Panel */}
        <section
          aria-labelledby="custom-title"
          className="mt-[35px] border border-obsidian bg-vellum-cream px-6 py-12 text-center"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-dahlen-rust">
            SUR MESURE
          </p>
          <h2
            id="custom-title"
            className="mt-2 text-[24px] font-bold uppercase tracking-[0.016em] text-obsidian"
          >
            HAVE YOUR OWN IDEA?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-[14px] leading-[1.5] text-charcoal">
            Send your reference images, preferred placement, and dimensions on {PRIMARY.name}. We will prepare a custom drawing and quote before you commit.
          </p>
          <div className="mt-6">
            <a
              href={bookingHref('CUSTOM')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[50px] border border-obsidian bg-obsidian px-[20px] py-[10px] text-[14px] font-medium uppercase tracking-[0.058em] text-bone-white no-underline transition-colors hover:bg-transparent hover:text-obsidian"
            >
              REQUEST CUSTOM DESIGN
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}