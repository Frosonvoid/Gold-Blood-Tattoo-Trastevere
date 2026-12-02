import { useState } from 'react'
import { ICONS, bookingHref, categoryOf, money, resolveProductImage } from '../data'
import type { Product } from '../data'

export default function ProductCard({ product }: { product: Product }) {
  const cat = categoryOf(product.category)
  const Icon = ICONS[cat.icon]
  const img = resolveProductImage(product)
  const sizeOptions = product.sizes ?? [product.size]
  const [selectedSize, setSelectedSize] = useState<string>(sizeOptions[0])

  return (
    <article className="flex flex-col bg-bone-white p-5">
      {/* Product Image Thumbnail — 15px border-radius, borderless, shadowless */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[15px] bg-vellum-cream">
        {img ? (
          <img
            src={img}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-pewter">
            <Icon size={40} weight="regular" aria-hidden="true" />
          </div>
        )}

        {product.soldOut && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50px] bg-bone-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.047em] text-obsidian">
            ÉPUISÉ
          </span>
        )}
      </div>

      {/* Centered Editorial Metadata */}
      <div className="mt-4 flex flex-1 flex-col items-center text-center">
        <h3 className="text-[12px] font-medium uppercase leading-[1.4] tracking-[0.047em] text-obsidian">
          {product.name}
        </h3>

        {/* Inline Size / Dimension Selector */}
        <div
          role="group"
          aria-label={`Select size for ${product.name}`}
          className="mt-2 flex flex-wrap items-center justify-center gap-[5px]"
        >
          {sizeOptions.map((sz) => {
            const active = selectedSize === sz
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                aria-pressed={active}
                className={`cursor-pointer bg-transparent px-1 py-0.5 text-[10px] font-medium uppercase tracking-[0.039em] transition-colors ${
                  active
                    ? 'text-obsidian underline underline-offset-4'
                    : 'text-pewter hover:text-obsidian'
                }`}
              >
                {sz}
              </button>
            )
          })}
        </div>

        {/* Price */}
        <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.047em] tabular-nums text-obsidian">
          {money(product)}
        </p>

        {/* Subtle Reference Line */}
        <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.1em] text-pewter">
          REF. {product.code}
        </p>

        {/* VOIR Pill CTA */}
        <a
          href={bookingHref(product.code, selectedSize)}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center justify-center rounded-[50px] border border-obsidian bg-transparent px-5 py-2 text-[11px] font-medium uppercase tracking-[0.058em] text-obsidian transition-colors hover:bg-obsidian hover:text-bone-white"
        >
          BOOK OPTION
        </a>
      </div>
    </article>
  )
}