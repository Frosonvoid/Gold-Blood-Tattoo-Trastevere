import {
  Lightning,
  PenNib,
  Moon,
  Palette,
  FirstAid,
  InstagramLogo,
  EnvelopeSimple,
  Storefront,
} from '@phosphor-icons/react'

/* ---------- assets ---------- */
const modules = import.meta.glob('./assets/*.{png,jpg,jpeg,jpe,webp,avif,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const IGNORED_ASSETS = new Set(['hero.png', 'react.svg', 'vite.svg'])

const assetMap = new Map<string, string>()
for (const [path, url] of Object.entries(modules)) {
  const filename = path.split('/').pop()!.toLowerCase()
  if (!IGNORED_ASSETS.has(filename)) {
    assetMap.set(filename, url)
  }
}

/** Resolve an image in src/assets by exact filename, case-insensitively. */
export function asset(name?: string): string | undefined {
  return name ? assetMap.get(name.toLowerCase()) : undefined
}

/* ---------- icons ---------- */
export const ICONS = {
  lightning: Lightning,
  pen: PenNib,
  moon: Moon,
  palette: Palette,
  care: FirstAid,
  instagram: InstagramLogo,
  email: EnvelopeSimple,
  studio: Storefront,
}
export type IconKey = keyof typeof ICONS

/* ---------- shop ---------- */
export interface Location {
  title: string
  address: string
  detail: string
  mapQuery: string
  hours: { days: string; time: string }[]
}

export const SHOP = {
  name: 'Gold Blood Tattoo Trastevere',
  shortName: 'GOLD BLOOD®',
  descriptor: 'TRASTEVERE · ROMA',
  subDescriptor: 'TATTOO ATELIER',
  tagline: "L'INCHIOSTRO INCONTRA L'ANIMA.",
  marqueeItems: [
    'OPEN EVERY DAY 12:00 – 02:00 · VIA DELLA SCALA 74, ROMA',
    'WALK-INS WELCOME · BOOKING VIA INSTAGRAM DM @GOLDBLOOD.TRASTEVERE',
    'FLASH · FINE LINE · BLACKWORK · COLOUR · 18+ STUDIO',
  ],
  logo:
    asset('logo.png') ??
    asset('logo.webp') ??
    asset('logo.jpg') ??
    asset('logo.svg') ??
    `${import.meta.env.BASE_URL}logo.png`,
  heroPhoto: asset('arm1.jpe'),
  currency: '€',
  orderVerb: 'VOIR',
  hoursLine: 'OPEN EVERY DAY, 12:00 – 02:00',
  locations: [
    {
      title: 'TRASTEVERE STUDIO',
      address: 'Via della Scala, 74, 00153 Roma RM, Italy',
      detail: 'In the heart of Trastevere, a few minutes on foot from Piazza di Santa Maria.',
      mapQuery: 'Gold Blood Tattoo Via della Scala 74 00153 Roma',
      hours: [{ days: 'EVERY DAY', time: '12:00 – 02:00' }],
    },
  ] as Location[],
  notes: [
    'Walk-ins are welcome when an artist is free. Booking by Instagram DM guarantees your slot.',
    'A deposit confirms every appointment and is deducted from the final price.',
    'You must be 18 or older and bring a valid photo ID.',
    'Please eat beforehand and avoid alcohol for 24 hours before your session.',
    'Prices marked “From” depend on size, detail and placement. You get a final quote in the DM.',
  ],
}

/* ---------- channels ---------- */
export interface Channel {
  id: string
  name: string
  handle: string
  href: string
  icon: IconKey
  bestFor: string
  reply: string
  action: string
}

export const CHANNELS: Channel[] = [
  {
    id: 'instagram',
    name: 'INSTAGRAM DM',
    handle: '@goldblood.trastevere',
    href: 'https://ig.me/m/goldblood.trastevere',
    icon: 'instagram',
    bestFor: 'Booking, flash codes, references and custom ideas',
    reply: 'Usually within a few hours',
    action: 'INQUIRE ON INSTAGRAM DM',
  },
  {
    id: 'email',
    name: 'EMAIL',
    handle: 'hello@goldbloodtattoo.it',
    href: 'mailto:hello@goldbloodtattoo.it',
    icon: 'email',
    bestFor: 'Cover-up reviews, large projects and gift vouchers',
    reply: 'Within 1–2 days',
    action: 'SEND AN EMAIL',
  },
  {
    id: 'studio',
    name: 'WALK IN',
    handle: 'Via della Scala, 74',
    href: 'https://www.google.com/maps/search/?api=1&query=Via%20della%20Scala%2074%2000153%20Roma',
    icon: 'studio',
    bestFor: 'Small flash pieces, placement consultations and aftercare',
    reply: 'Right away, 12:00 – 02:00',
    action: 'GET DIRECTIONS',
  },
]

/* ---------- categories ---------- */
export interface Category {
  id: string
  name: string
  blurb: string
  icon: IconKey
}

export const CATEGORIES: Category[] = [
  {
    id: 'flash',
    name: 'FLASH',
    blurb: 'Ready-to-ink designs from our artists, priced and waiting.',
    icon: 'lightning',
  },
  {
    id: 'fine-line',
    name: 'FINE LINE',
    blurb: 'Delicate single-needle work for script, botanicals and symbols.',
    icon: 'pen',
  },
  {
    id: 'blackwork',
    name: 'BLACKWORK',
    blurb: 'Solid black, ornamental bands and bold graphic shapes.',
    icon: 'moon',
  },
  {
    id: 'color',
    name: 'COLOUR',
    blurb: 'Neo-traditional and watercolour pieces with rich saturation.',
    icon: 'palette',
  },
  {
    id: 'care',
    name: 'AFTERCARE & GIFTS',
    blurb: 'Keep it healing well, or give someone their first tattoo.',
    icon: 'care',
  },
]

/* ---------- products ---------- */
export interface Product {
  id: string
  code: string
  name: string
  category: string
  price: number
  from?: boolean
  size: string
  sizes?: string[]
  specs: string
  description: string
  soldOut?: boolean
  image?: string
}

export const PRODUCTS: Product[] = [
  // Flash
  {
    id: 'moth-moonlight',
    code: 'FL-01',
    name: 'MOTH IN MOONLIGHT',
    category: 'flash',
    price: 90,
    size: '8 CM',
    sizes: ['6 CM', '8 CM', '10 CM', '12 CM'],
    specs: 'Black ink with pink dotwork shading',
    description: 'A luna moth with crescent wings, made for the forearm or calf.',
    image: 'arm1.jpe',
  },
  {
    id: 'gilded-serpent',
    code: 'FL-02',
    name: 'GILDED SERPENT',
    category: 'flash',
    price: 110,
    size: '10 CM',
    sizes: ['8 CM', '10 CM', '14 CM', '18 CM'],
    specs: 'Black linework, gold-toned stipple',
    description: 'A coiling snake with scale detail that wraps naturally around limbs.',
    image: 'arm2.jpeg',
  },
  {
    id: 'lupa-capitolina',
    code: 'FL-03',
    name: 'LUPA CAPITOLINA',
    category: 'flash',
    price: 130,
    size: '12 CM',
    sizes: ['10 CM', '12 CM', '15 CM'],
    specs: 'Black and grey, fine shading',
    description: 'Rome’s she-wolf in a compact piece that nods to the city outside our door.',
  },

  // Fine line
  {
    id: 'botanical-sprig',
    code: 'FN-01',
    name: 'BOTANICAL SPRIG',
    category: 'fine-line',
    price: 80,
    from: true,
    size: '5–12 CM',
    sizes: ['5 CM', '8 CM', '10 CM', '12 CM'],
    specs: 'Single needle, black ink',
    description: 'Olive, jasmine or wild herbs drawn with a feather-light line.',
    image: 'arm3.jpeg',
  },
  {
    id: 'script-dates',
    code: 'FN-02',
    name: 'SCRIPT & DATES',
    category: 'fine-line',
    price: 60,
    from: true,
    size: 'UP TO 10 CM',
    sizes: ['4 CM', '6 CM', '8 CM', '10 CM'],
    specs: 'Single needle, custom lettering',
    description: 'Names, dates or a short phrase set in a typeface we design with you.',
  },
  {
    id: 'constellation',
    code: 'FN-03',
    name: 'CONSTELLATION',
    category: 'fine-line',
    price: 70,
    size: '6 CM',
    sizes: ['5 CM', '6 CM', '8 CM'],
    specs: 'Fine dots and hairline links',
    description: 'Your birth-sky constellation, mapped star by star.',
  },

  // Blackwork
  {
    id: 'ornamental-band',
    code: 'BW-01',
    name: 'ORNAMENTAL BAND',
    category: 'blackwork',
    price: 180,
    from: true,
    size: 'WRAPS ARM OR ANKLE',
    sizes: ['ANKLE', 'WRIST', 'FOREARM', 'BICEP'],
    specs: 'Solid black, geometric pattern',
    description: 'A continuous pattern band that follows the shape of your limb.',
    image: 'leg2.jpeg',
  },
  {
    id: 'sacred-heart',
    code: 'BW-02',
    name: 'SACRED HEART',
    category: 'blackwork',
    price: 220,
    from: true,
    size: '12–18 CM',
    sizes: ['12 CM', '15 CM', '18 CM'],
    specs: 'Solid black with negative-space rays',
    description: 'A heavy, high-contrast take on the Roman Catholic classic.',
  },
  {
    id: 'half-day-session',
    code: 'BW-03',
    name: 'HALF-DAY SESSION',
    category: 'blackwork',
    price: 350,
    from: true,
    size: '4 HOURS',
    sizes: ['3H', '4H', 'FULL DAY'],
    specs: 'Large-scale blackwork, one artist',
    description: 'A reserved block of time for a big piece or the start of a sleeve.',
  },

  // Colour
  {
    id: 'neo-trad-panther',
    code: 'CL-01',
    name: 'NEO-TRADITIONAL PANTHER',
    category: 'color',
    price: 200,
    from: true,
    size: '12–20 CM',
    sizes: ['12 CM', '16 CM', '20 CM'],
    specs: 'Bold outline, saturated colour fill',
    description: 'A prowling panther in jewel tones with thick, confident lines.',
  },
  {
    id: 'watercolor-peony',
    code: 'CL-02',
    name: 'WATERCOLOUR PEONY',
    category: 'color',
    price: 160,
    from: true,
    size: '10–15 CM',
    sizes: ['10 CM', '12 CM', '15 CM'],
    specs: 'Soft gradients, loose splashes',
    description: 'A blooming peony in pink and gold washes with no hard outline.',
  },

  // Aftercare & gifts
  {
    id: 'healing-balm',
    code: 'AC-01',
    name: 'HEALING BALM',
    category: 'care',
    price: 14,
    size: '50 ML',
    sizes: ['50 ML', '100 ML'],
    specs: 'Fragrance-free, vegan',
    description: 'A thin, breathable balm for days 3 to 14 of healing.',
  },
  {
    id: 'wrap-pack',
    code: 'AC-02',
    name: 'SECOND-SKIN WRAP PACK',
    category: 'care',
    price: 9,
    size: '3 SHEETS',
    sizes: ['3 SHEETS', '6 SHEETS'],
    specs: 'Transparent, waterproof',
    description: 'Protect fresh ink on the first night and during showers.',
  },
  {
    id: 'gift-voucher',
    code: 'AC-03',
    name: 'GIFT VOUCHER',
    category: 'care',
    price: 50,
    from: true,
    size: 'ANY VALUE',
    sizes: ['€50', '€100', '€150', '€250'],
    specs: 'Valid for 12 months',
    description: 'Let someone choose their own design. Delivered as a card or in the DM.',
  },
]

/* ---------- helpers ---------- */
export const PRIMARY = CHANNELS[0]

export const money = (p: Product) => `${p.from ? 'FROM ' : ''}${SHOP.currency}${p.price}`

export const categoryOf = (id: string) => CATEGORIES.find((c) => c.id === id)!

export const itemsIn = (categoryId: string) => PRODUCTS.filter((p) => p.category === categoryId)

/** Explicit asset lookup only—no rotating fallback across categories. */
export function resolveProductImage(product: Product): string | undefined {
  return asset(product.image)
}

/** Appends ?ref=CODE cleanly to the primary booking channel URL. */
export function bookingHref(code?: string, variant?: string): string {
  const params = new URLSearchParams()
  if (code) params.set('ref', code)
  if (variant) params.set('size', variant)
  const query = params.toString()
  if (!query) return PRIMARY.href
  const separator = PRIMARY.href.includes('?') ? '&' : '?'
  return `${PRIMARY.href}${separator}${query}`
}

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`