/**
 * HOMEPAGE CONTENT
 * ---------------------------------------------------------------
 * Every word on the homepage that is not already in another data file.
 * Prices come from packagesData.js and the FAQ from faq.js (which must stay
 * in step with the FAQPage JSON-LD in index.html), so neither is copied here.
 */

export const WHATSAPP_NUMBER = '919574255382';
export const WHATSAPP_DISPLAY = '+91 95742 55382';
export const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const HERO_STATS = [
  { value: '13', label: 'projects live' },
  { value: '5–22 days', label: 'to launch' },
  { value: '₹0', label: 'monthly platform fee', circled: true },
];

/** The strip under the hero. Icons live in public/images/icons. */
export const KINDS = [
  { icon: 'cake', label: 'Bakeries' },
  { icon: 'window', label: 'Curtain shops' },
  { icon: 'factory', label: 'Factories' },
  { icon: 'tooth', label: 'Clinics' },
  { icon: 'bowl', label: 'Restaurants' },
  { icon: 'house', label: 'Real estate' },
];

/** "What I build". `preview` picks the mini UI drawn at the top of the card. */
export const SERVICES = [
  {
    preview: 'web',
    title: 'Custom websites',
    text: 'Designed around your products and customers, fast on phones, in any language you need.',
    example: 'e.g. VARAKH, Northfold',
    tone: 'light',
  },
  {
    preview: 'store',
    title: 'Online stores',
    text: 'Catalogue, cart and payments — or orders straight to WhatsApp if that is how you sell today.',
    example: 'e.g. Shree Clay Art',
    tone: 'light',
  },
  {
    preview: 'quote',
    title: 'Instant quotes & builders',
    text: 'Customers build a cake or enter a window size and see the price from your own rates.',
    example: 'e.g. Parda Studio',
    tone: 'sun',
  },
  {
    preview: 'book',
    title: 'Bookings & appointments',
    text: 'Slots, tables or site visits booked online, with reminders sent on WhatsApp.',
    example: 'e.g. Ember & Oak',
    tone: 'light',
  },
  {
    preview: 'admin',
    title: 'Admin panels & dashboards',
    text: 'Orders, leads, stock and staff in one place — built for how you work, not a generic template.',
    example: 'e.g. ForgeLine OS',
    tone: 'light',
  },
  {
    preview: 'ops',
    title: 'Hosting & DevOps',
    text: 'Deployed, monitored and backed up. I keep it running after launch so you never deal with servers.',
    example: 'AWS · Docker · CI/CD',
    tone: 'dark',
  },
];

/** "How it works" — the four steps a customer's order goes through. */
export const STEPS = [
  {
    title: 'Your customer',
    sub: 'Picks, measures, books',
    long: 'Your customer chooses a cake, enters a window size or picks a slot — on their phone, in their own language.',
  },
  {
    title: 'Your website',
    sub: 'Prices it instantly',
    long: 'The website works out the price on the spot from your own rates, so nobody waits days for a quote.',
  },
  {
    title: 'Your admin panel',
    sub: 'Orders, quotes, stock',
    long: 'Every order and lead lands in an admin panel built for how you run the shop — not a generic dashboard.',
  },
  {
    title: 'Your WhatsApp',
    sub: 'You get pinged',
    long: 'You get a WhatsApp message with the details, so you can reply in one tap from wherever you are.',
  },
];

/** Tech chip icons, in public/images/tech. */
export const TECH_ICONS = {
  React: 'react',
  TypeScript: 'typescript',
  'Node.js': 'nodejs',
  MongoDB: 'mongodb',
  'Three.js': 'threejs',
  'Socket.IO': 'socketio',
  Tailwind: 'tailwindcss',
  'Framer Motion': 'framermotion',
  'Claude API': 'claude-ai',
};

/** The three large project cards. Screenshots are in public/images. */
export const FEATURED = [
  {
    no: '01',
    name: 'Parda Studio',
    tag: 'curtains, priced in seconds',
    kind: 'Curtain shop · AI stylist',
    text: 'Customers pick real fabrics, enter their window size and see a line-by-line price. An AI stylist suggests fabrics in three languages.',
    problem: 'Prices needed a site visit and days of waiting',
    built: 'Instant quotes, AI stylist, leads & orders admin',
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Claude API'],
    desktop: '/images/parda-studio.webp',
    phone: '/images/parda-studio-phone.webp',
    pin: true,
    stage: 'sun',
    live: 'https://parda-studio.vercel.app/',
  },
  {
    no: '02',
    name: 'ForgeLine OS',
    tag: 'the factory floor, live',
    kind: 'Auto-part manufacturing',
    text: 'A 3D and 2D view of a 23-machine demo plant with machine status, QR job cards, quality charts and a Gujarati view for the floor.',
    problem: 'Downtime found only at shift end',
    built: 'Live floor, QR job cards, quality reports',
    stack: ['React', 'Three.js', 'Node.js', 'Socket.IO'],
    desktop: '/images/forgeline-os.webp',
    phone: '',
    cursor: true,
    stage: 'dark',
    live: 'https://forgeline-os.vercel.app/',
  },
  {
    no: '03',
    name: 'VARAKH',
    tag: 'a sweets brand online',
    kind: 'Indian sweets brand',
    text: 'A bilingual English/Gujarati brand site for sweets, snacks and festive gift boxes, with the making process told as a story.',
    problem: 'Orders only by phone, no brand online',
    built: 'Bilingual store with product carousel & cart',
    stack: ['React', 'Framer Motion', 'Tailwind'],
    desktop: '/images/varakh.webp',
    phone: '/images/varakh-phone.webp',
    stage: 'sand',
    live: 'https://varakh.vercel.app/',
  },
];

export const MORE_WORK = [
  { src: '/images/northfold.webp', name: 'Northfold', kind: 'Architecture studio', live: 'https://northfold-sable.vercel.app/' },
  { src: '/images/vantage-estates.webp', name: 'Vantage Estates', kind: 'Property search · Mumbai', live: 'https://vantage-estates-nine.vercel.app/' },
  { src: '/images/shree-clay-art.webp', name: 'Shree Clay Art', kind: 'Pottery store', live: 'https://shree-clay-art.vercel.app/' },
];

export const ABOUT_FACTS = [
  { label: 'Education', value: 'MCA, Amity University' },
  { label: 'On Upwork', value: 'Rising Talent' },
  { label: 'Languages', value: 'ગુજરાતી · हिन्दी · English' },
  { label: 'Stack', value: 'MERN + AWS / Docker' },
];
