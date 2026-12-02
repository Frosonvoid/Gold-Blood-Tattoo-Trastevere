import { CHANNELS, SHOP, mapsUrl } from '../data'

export default function Contact() {
  return (
    <div className="pb-16">
      {/* Vellum Cream Header Band */}
      <header className="w-full border-b border-obsidian bg-vellum-cream px-5 py-12 text-center sm:px-8">
        <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-charcoal">
          APPOINTMENTS & WALK-INS
        </p>
        <h1 className="mt-2 text-[33px] font-bold uppercase leading-[1.15] tracking-[0.053em] text-obsidian">
          CONTACT
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-[14px] leading-[1.5] text-charcoal">
          The fastest way to book is {CHANNELS[0].name}. Reach out directly or visit our Trastevere studio.
        </p>
      </header>

      <div className="mx-auto max-w-[1400px] px-5 pt-[35px] sm:px-8">
        <div className="grid items-start gap-[35px] lg:grid-cols-12">
          {/* Left Column: Booking Channels */}
          <section aria-labelledby="channels-title" className="lg:col-span-7">
            <h2
              id="channels-title"
              className="border-b border-obsidian pb-3 text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian"
            >
              BOOKING CHANNELS
            </h2>

            <ul className="divide-y divide-obsidian border-b border-obsidian">
              {CHANNELS.map((c, index) => {
                const isPrimary = index === 0
                return (
                  <li key={c.id} className="py-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-[18px] font-bold uppercase tracking-[0.028em] text-obsidian">
                        {c.name}
                      </h3>
                      {isPrimary && (
                        <span className="rounded-[50px] border border-obsidian bg-vellum-cream px-4 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-obsidian">
                          PREFERRED
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.047em] text-dahlen-rust">
                      {c.handle}
                    </p>

                    <dl className="mt-4 grid grid-cols-1 gap-y-1.5 text-[14px] sm:grid-cols-[130px_1fr]">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-pewter">
                        BEST FOR
                      </dt>
                      <dd className="text-charcoal">{c.bestFor}</dd>

                      <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-pewter">
                        REPLY TIME
                      </dt>
                      <dd className="text-charcoal">{c.reply}</dd>
                    </dl>

                    <div className="mt-5">
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center justify-center rounded-[50px] border border-obsidian px-[20px] py-[10px] text-[12px] font-medium uppercase tracking-[0.058em] no-underline transition-colors ${
                          isPrimary
                            ? 'bg-obsidian text-bone-white hover:bg-bone-white hover:text-obsidian'
                            : 'bg-transparent text-obsidian hover:bg-obsidian hover:text-bone-white'
                        }`}
                      >
                        {c.action}
                      </a>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* Right Column: Studio Location & Notes */}
          <section aria-labelledby="visit-title" className="space-y-[30px] lg:col-span-5">
            <h2
              id="visit-title"
              className="border-b border-obsidian pb-3 text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian"
            >
              VISIT THE STUDIO
            </h2>

            {SHOP.locations.map((loc) => (
              <div key={loc.title} className="border border-obsidian bg-vellum-cream p-6">
                <h3 className="text-[18px] font-bold uppercase tracking-[0.028em] text-obsidian">
                  {loc.title}
                </h3>
                <address className="mt-2 not-italic text-[14px] text-charcoal">
                  {loc.address}
                </address>
                <p className="mt-2 text-[14px] leading-[1.5] text-charcoal">
                  {loc.detail}
                </p>

                <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-obsidian pt-4 text-[12px] font-medium uppercase tracking-[0.047em]">
                  {loc.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <dt className="text-pewter">{h.days}</dt>
                      <dd className="text-obsidian">{h.time}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5">
                  <a
                    href={mapsUrl(loc.mapQuery)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-[50px] border border-obsidian bg-transparent px-[20px] py-[10px] text-[12px] font-medium uppercase tracking-[0.058em] text-obsidian no-underline transition-colors hover:bg-obsidian hover:text-bone-white"
                  >
                    OPEN GOOGLE MAPS
                  </a>
                </div>
              </div>
            ))}

            <div className="border border-obsidian bg-bone-white p-6">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.064em] text-obsidian">
                GOOD TO KNOW
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.5] text-charcoal">
                {SHOP.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="text-obsidian">—</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}