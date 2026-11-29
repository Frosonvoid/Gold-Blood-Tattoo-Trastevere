import {
  Lightning, PenNib, Moon, Palette, FirstAid,
  InstagramLogo, EnvelopeSimple, Storefront,
} from '@phosphor-icons/react'

/* ---------- assets ---------- */
const modules = import.meta.glob('./assets/*.{png,jpg,jpeg,webp,avif,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const assetMap = new Map<string, string>()
for (const [path, url] of Object.entries(modules)) {
  assetMap.set(path.split('/').pop()!.toLowerCase(), url)
}

/** Resolve an image in src/assets by filename, case-insensitively. */
export function asset(name?: string): string | undefined {
  return name ? assetMap.get(name.toLowerCase()) : undefined
}

/** Every non-logo image, used as a rotating fallback for items without a photo. */
const sampleAssets = [...assetMap.entries()]
  .filter(([name]) => !name.startsWith('logo'))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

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
  shortName: 'Gold Blood',
  descriptor: 'Tattoo Trastevere',
  tagline: "L'inchiostro incontra l'anima.",
  logo: asset('logo.png') ?? asset('logo.webp') ?? asset('logo.jpg') ?? asset('logo.svg'),
  currency: '€',
  orderVerb: 'Book',
  hoursLine: 'Open every day, 12:00 – 02:00',
  locations: [
    {
      title: 'Trastevere Studio',
      address: 'Via della Scala, 74, 00153 Roma RM, Italy',
      detail: 'In the heart of Trastevere, a few minutes on foot from Piazza di Santa Maria.',
      mapQuery: 'Gold Blood Tattoo Via della Scala 74 00153 Roma',
      hours: [{ days: 'Every day', time: '12:00 – 02:00' }],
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

/* ---------- channels (index 0 = primary ordering channel) ---------- */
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
    name: 'Instagram DM',
    handle: '@goldblood.trastevere',
    href: 'https://ig.me/m/goldblood.trastevere',
    icon: 'instagram',
    bestFor: 'Booking, flash codes, references and custom ideas',
    reply: 'Usually within a few hours',
    action: 'Open Instagram DM',
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'hello@goldbloodtattoo.it',
    href: 'mailto:hello@goldbloodtattoo.it',
    icon: 'email',
    bestFor: 'Cover-up reviews, large projects and gift vouchers',
    reply: 'Within 1–2 days',
    action: 'Send an email',
  },
  {
    id: 'studio',
    name: 'Walk in',
    handle: 'Via della Scala, 74',
    href: 'https://www.google.com/maps/search/?api=1&query=Via%20della%20Scala%2074%2000153%20Roma',
    icon: 'studio',
    bestFor: 'Small flash pieces, piercings advice and aftercare',
    reply: 'Right away, 12:00 – 02:00',
    action: 'Get directions',
  },
]

/* ---------- categories ---------- */
export interface Category {
  id: string
  name: string
  blurb: string
  icon: IconKey
  petal: string
  bg: string
  heart: string
}

export const CATEGORIES: Category[] = [
  { id: 'flash', name: 'Flash', blurb: 'Ready-to-ink designs from our artists, priced and waiting.', icon: 'lightning', petal: '#FF2D9A', bg: '#2C1424', heart: '#FF2D9A' },
  { id: 'fine-line', name: 'Fine line', blurb: 'Delicate single-needle work for script, botanicals and symbols.', icon: 'pen', petal: '#E8C77A', bg: '#2A2412', heart: '#E8C77A' },
  { id: 'blackwork', name: 'Blackwork', blurb: 'Solid black, ornamental bands and bold graphic shapes.', icon: 'moon', petal: '#FCFAEE', bg: '#26232C', heart: '#FCFAEE' },
  { id: 'color', name: 'Colour', blurb: 'Neo-traditional and watercolour pieces with rich saturation.', icon: 'palette', petal: '#6FE0D2', bg: '#122A29', heart: '#6FE0D2' },
  { id: 'care', name: 'Aftercare & gifts', blurb: 'Keep it healing well, or give someone their first tattoo.', icon: 'care', petal: '#A78BFA', bg: '#1F1A33', heart: '#A78BFA' },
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
  specs: string
  description: string
  badge?: string
  image?: string
}

export const PRODUCTS: Product[] = [
  // Flash
  { id: 'moth-moonlight', code: 'FL-01', name: 'Moth in Moonlight', category: 'flash', price: 90, size: '8 cm', specs: 'Black ink with pink dotwork shading', description: 'A luna moth with crescent wings, made for the forearm or calf.', badge: 'Fan favourite' },
  { id: 'gilded-serpent', code: 'FL-02', name: 'Gilded Serpent', category: 'flash', price: 110, size: '10 cm', specs: 'Black linework, gold-toned stipple', description: 'A coiling snake with scale detail that wraps naturally around limbs.' },
  { id: 'lupa-capitolina', code: 'FL-03', name: 'Lupa Capitolina', category: 'flash', price: 130, size: '12 cm', specs: 'Black and grey, fine shading', description: 'Rome’s she-wolf in a compact piece that nods to the city outside our door.', badge: 'Roman icon' },

  // Fine line
  { id: 'botanical-sprig', code: 'FN-01', name: 'Botanical Sprig', category: 'fine-line', price: 80, from: true, size: '5–12 cm', specs: 'Single needle, black ink', description: 'Olive, jasmine or wild herbs drawn with a feather-light line.' },
  { id: 'script-dates', code: 'FN-02', name: 'Script & Dates', category: 'fine-line', price: 60, from: true, size: 'Up to 10 cm', specs: 'Single needle, custom lettering', description: 'Names, dates or a short phrase set in a typeface we design with you.' },
  { id: 'constellation', code: 'FN-03', name: 'Constellation', category: 'fine-line', price: 70, size: '6 cm', specs: 'Fine dots and hairline links', description: 'Your birth-sky constellation, mapped star by star.', badge: 'New' },

  // Blackwork
  { id: 'ornamental-band', code: 'BW-01', name: 'Ornamental Band', category: 'blackwork', price: 180, from: true, size: 'Wraps arm or ankle', specs: 'Solid black, geometric pattern', description: 'A continuous pattern band that follows the shape of your limb.' },
  { id: 'sacred-heart', code: 'BW-02', name: 'Sacred Heart', category: 'blackwork', price: 220, from: true, size: '12–18 cm', specs: 'Solid black with negative-space rays', description: 'A heavy, high-contrast take on the Roman Catholic classic.', badge: 'Bold' },
  { id: 'half-day-session', code: 'BW-03', name: 'Half-Day Session', category: 'blackwork', price: 350, from: true, size: '4 hours', specs: 'Large-scale blackwork, one artist', description: 'A reserved block of time for a big piece or the start of a sleeve.' },

  // Colour
  { id: 'neo-trad-panther', code: 'CL-01', name: 'Neo-Traditional Panther', category: 'color', price: 200, from: true, size: '12–20 cm', specs: 'Bold outline, saturated colour fill', description: 'A prowling panther in jewel tones with thick, confident lines.', badge: 'Signature' },
  { id: 'watercolor-peony', code: 'CL-02', name: 'Watercolour Peony', category: 'color', price: 160, from: true, size: '10–15 cm', specs: 'Soft gradients, loose splashes', description: 'A blooming peony in pink and gold washes with no hard outline.' },

  // Aftercare & gifts
  { id: 'healing-balm', code: 'AC-01', name: 'Healing Balm', category: 'care', price: 14, size: '50 ml', specs: 'Fragrance-free, vegan', description: 'A thin, breathable balm for days 3 to 14 of healing.' },
  { id: 'wrap-pack', code: 'AC-02', name: 'Second-Skin Wrap Pack', category: 'care', price: 9, size: '3 sheets', specs: 'Transparent, waterproof', description: 'Protect fresh ink on the first night and during showers.' },
  { id: 'gift-voucher', code: 'AC-03', name: 'Gift Voucher', category: 'care', price: 50, from: true, size: 'Any value', specs: 'Valid for 12 months', description: 'Let someone choose their own design. Delivered as a card or in the DM.', badge: 'Gift' },
]

/* ---------- helpers ---------- */
export const PRIMARY = CHANNELS[0]

export const money = (p: Product) => `${p.from ? 'From ' : ''}${SHOP.currency}${p.price}`

export const categoryOf = (id: string) => CATEGORIES.find((c) => c.id === id)!

export const itemsIn = (categoryId: string) => PRODUCTS.filter((p) => p.category === categoryId)

/** Explicit image, else a sample asset chosen by rotating through the product list. */
export function productImage(p: Product): string | undefined {
  const own = asset(p.image)
  if (own) return own
  if (sampleAssets.length === 0) return undefined
  return sampleAssets[PRODUCTS.indexOf(p) % sampleAssets.length]
}

export const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`