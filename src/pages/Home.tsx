import { CATEGORIES, PRODUCTS, SHOP, itemsIn } from '../data'
import ProductCard from '../components/ProductCard'

export default function Home({ onOpenClub }: { onOpenClub: () => void }) {
  const rowOne = PRODUCTS.slice(0, 4)
  const rowTwo = PRODUCTS.slice(4, 8)

  return (
    <>
      {/* 1. Split Editorial Hero — 50/50 Hard Edge */}
      <section className="grid w-full grid-cols-1 border-b border-obsidian lg:grid-cols-2">
        {/* Left Half: Desaturated High-Contrast Studio Photography */}
        <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-obsidian bg-charcoal lg:aspect-auto lg:min-h-[540px] lg:border-b-0 lg:border-r">
          {SHOP.heroPhoto ? (
            <img
              src={SHOP.heroPhoto}
              alt={`${SHOP.name} studio work`}
              className="h-full w-full object-cover grayscale contrast-[1.08]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-charcoal text-[12px] font-medium uppercase tracking-[0.08em] text-bone-white">
              {SHOP.name}
            </div>
          )}
        </div>

        {/* Right Half: Solid Vellum Cream (#f7f5e8) Color-Block Panel */}
        <div className="relative flex min-h-[420px] flex-col items-center justify-center bg-vellum-cream px-6 py-14 text-center lg:min-h-[540px]">
          {SHOP.logo && (
            <div className="mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-obsidian bg-obsidian p-3 sm:h-40 sm:w-40">
              <img
                src={SHOP.logo}
                alt={`${SHOP.name} crest`}
                className="h-full w-full object-contain"
              />
            </div>
          )}

          <p className="text-[21px] font-medium uppercase leading-[1.2] tracking-[0.016em] text-obsidian">
            {SHOP.shortName}
          </p>

          <h1 className="mt-1 text-[36px] font-bold uppercase leading-[1.15] tracking-[0.016em] text-dahlen-rust sm:text-[45px]">
            TRASTEVERE
          </h1>

          <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.1em] text-obsidian">
            {SHOP.subDescriptor} · ROMA
          </p>

          {/* EXPLORE ARCHIVE Ghost Pill Button */}
          <div className="mt-8 lg:absolute lg:bottom-7 lg:left-7 lg:mt-0">
            <a
              href="#/catalog"
              className="inline-flex items-center justify-center rounded-[50px] border border-obsidian bg-transparent px-[22px] py-[10px] text-[12px] font-medium uppercase tracking-[0.058em] text-obsidian no-underline transition-colors hover:bg-obsidian hover:text-bone-white"
            >
              EXPLORE ARCHIVE
            </a>
          </div>
        </div>
      </section>

      {/* 2. Product Grid — Row 1 (4-Column Catalogue) */}
      <section className="mx-auto max-w-[1400px] px-5 pt-[35px] sm:px-8">
        <div className="mb-4 flex items-center justify-between border-b border-obsidian pb-3">
          <h2 className="text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian">
            SELECTED FLASH & FINE LINE
          </h2>
          <a
            href="#/catalog"
            className="text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian no-underline hover:underline"
          >
            TOUT VOIR ({PRODUCTS.length})
          </a>
        </div>

        <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {rowOne.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. Full-Width Vellum Cream Collection Banner */}
      <section className="mt-[35px] w-full border-y border-obsidian bg-vellum-cream px-5 py-14 text-center sm:px-8">
        <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-charcoal">
          VIA DELLA SCALA 74 · ROMA
        </p>
        <h2 className="mt-2 text-[28px] font-bold uppercase leading-[1.15] tracking-[0.053em] text-obsidian sm:text-[33px]">
          {SHOP.tagline}
        </h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#/catalog"
            className="inline-flex items-center justify-center rounded-[50px] border border-obsidian bg-obsidian px-[22px] py-[10px] text-[12px] font-medium uppercase tracking-[0.058em] text-bone-white no-underline transition-colors hover:bg-transparent hover:text-obsidian"
          >
            VOIR LE CATALOGUE
          </a>
          <button
            type="button"
            onClick={onOpenClub}
            className="cursor-pointer rounded-[50px] border border-obsidian bg-transparent px-[22px] py-[10px] text-[12px] font-medium uppercase tracking-[0.058em] text-obsidian transition-colors hover:bg-obsidian hover:text-bone-white"
          >
            NEWSLETTER
          </button>
        </div>
      </section>

      {/* 4. Product Grid — Row 2 (4-Column Catalogue) */}
      <section className="mx-auto max-w-[1400px] px-5 pt-[35px] sm:px-8">
        <div className="mb-4 flex items-center justify-between border-b border-obsidian pb-3">
          <h2 className="text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian">
            BLACKWORK & SESSIONS
          </h2>
          <a
            href="#/catalog/blackwork"
            className="text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian no-underline hover:underline"
          >
            VOIR BLACKWORK
          </a>
        </div>

        <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {rowTwo.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Minimalist Hairline Category Index */}
      <section className="mx-auto max-w-[1400px] px-5 pt-[35px] sm:px-8">
        <div className="border-t border-obsidian">
          {CATEGORIES.map((cat) => {
            const count = itemsIn(cat.id).length
            return (
              <a
                key={cat.id}
                href={`#/catalog/${cat.id}`}
                className="flex flex-col justify-between gap-2 border-b border-obsidian py-5 text-obsidian no-underline transition-colors hover:bg-vellum-cream sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="w-48 text-[18px] font-bold uppercase tracking-[0.028em]">
                    {cat.name}
                  </span>
                  <span className="text-[14px] text-charcoal">{cat.blurb}</span>
                </div>

                <span className="text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian">
                  VOIR ({count}) →
                </span>
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}