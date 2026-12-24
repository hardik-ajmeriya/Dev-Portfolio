/**
 * WEBSITE PACKAGES — every word, price and link on /packages
 * ---------------------------------------------------------------
 * The page (src/pages/Packages.jsx) only lays this out. To change a price,
 * a delivery time or a feature, edit it here and rebuild; nothing in the
 * layout needs to change.
 *
 *   Price:    packages[i].price         (a plain number, e.g. 25000)
 *   Feature:  packages[i].features      (one string per bullet)
 *   Table:    comparison.rows           (one row = label + 3 values)
 *
 * Prices are numbers, not strings, so they are formatted the same way
 * everywhere (₹25,000) and the structured data (scripts/build-schema.mjs)
 * can publish them as real prices. A value that starts with "+ " in the
 * comparison table is drawn with an accent "+", meaning "added on top of the
 * package before".
 *
 * SEO: the search phrases people actually type — "website design price",
 * "website for small business", "online store", "Rajkot" — are worked into
 * headings and intro lines here rather than stuffed into hidden tags. Keep
 * them reading naturally if you edit; Google ranks pages that read well.
 */

const WA_NUMBER = '919574255382';
const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const WHATSAPP = {
  general: wa('Hi Hardik, I saw your website packages.'),
  starter: wa('Hi Hardik, I am interested in the Starter package.'),
  standard: wa('Hi Hardik, I am interested in the Standard package.'),
  advanced: wa('Hi Hardik, I am interested in the Advanced package.'),
};

/**
 * The "Download PDF" button. app/public/packages.pdf is GENERATED from this
 * file by scripts/packages-pdf — after changing a price or feature here, run
 * `npm run build` in that folder too, or the PDF will show the old prices.
 */
export const PDF_URL = '/packages.pdf';

/** "₹15,000" — Indian digit grouping, done by hand so server and browser agree. */
export function formatINR(n) {
  const s = String(Math.round(n));
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${last3}` : last3;
  return `₹${grouped}`;
}

// ------------------------------------------------------------------- SEO

export const PACKAGES_SEO = {
  path: '/packages',
  title: 'Website Packages for Small Businesses in Rajkot - Hardik Ajmeriya',
  description:
    'Website packages from Rs 15,000 for shops, cafes, gyms and manufacturers. Online store, quotation, booking and loyalty systems.',
  ogTitle: 'Website Packages for Small Businesses — from ₹15,000',
  ogDescription:
    'Starter, Standard and Advanced website packages for shops, cafes, gyms and manufacturers. Online store, quotation, booking and loyalty systems. Built in Rajkot, delivered across India.',
  ogImageAlt: 'Hardik Ajmeriya — website packages for small businesses',
};

// ------------------------------------------------------------------ HERO

export const hero = {
  eyebrow: 'Website packages · Rajkot, Gujarat · All India',
  h1: 'Website packages for every business',
  subline:
    'From local shops to manufacturers. Pick a package, choose what your business needs, and start getting customers online.',
  primary: 'See packages',
  secondary: 'Chat on WhatsApp',
};

// ---------------------------------------------------------- HOW IT WORKS

export const steps = {
  heading: 'How it works: from a WhatsApp chat to a live website',
  items: [
    {
      title: 'Choose your package',
      body: 'Tell me about your business on WhatsApp and I will suggest the right package.',
    },
    {
      title: 'Share your content',
      body: 'Send your logo, photos and business details, along with the advance payment.',
    },
    {
      title: 'Go live',
      body: 'Your website is ready, with a video guide that shows you how to manage it.',
    },
  ],
};

// -------------------------------------------------------------- PACKAGES

export const packagesIntro = {
  heading: 'Website design packages and prices',
  note: 'Fixed prices for small business websites, from a simple 5-page site to an online store or booking system.',
};

export const packages = [
  {
    id: 'starter',
    // Used by the cost estimator (src/lib/quote.js): what the base price covers.
    limits: { pages: 5, items: 20 },
    name: 'Starter',
    price: 15000,
    delivery: '5-7 working days',
    bestFor: 'Best for getting online fast on a small budget.',
    features: [
      'Up to 5 pages',
      'WhatsApp, call button and Google Map',
      'Fast on mobile, basic SEO setup',
      'QR poster for your shop',
      '2 revisions, 15 days free support',
    ],
    cta: 'Choose Starter',
    whatsapp: WHATSAPP.starter,
    recommended: false,
  },
  {
    id: 'standard',
    limits: { pages: 10, items: 50 },
    name: 'Standard',
    price: 25000,
    delivery: '10-12 working days',
    bestFor: 'Best for showing your full range and updating it yourself.',
    features: [
      'Everything in Starter',
      'Up to 10 pages + catalogue of 50 items',
      'Admin panel: update items, offers and gallery yourself',
      'Enquiry form to your email + video guide',
      '3 revisions, 30 days free support',
    ],
    cta: 'Choose Standard',
    whatsapp: WHATSAPP.standard,
    recommended: true,
  },
  {
    id: 'advanced',
    limits: { pages: 10, items: 50 },
    name: 'Advanced',
    price: 49000,
    delivery: '20-22 working days',
    bestFor: 'Best for taking orders, bookings or quotes online.',
    features: [
      'Everything in Standard',
      '1 business module of your choice',
      'Custom design for your business flow',
      'AI writes your item descriptions',
      '3 revisions, 30 days free support',
    ],
    cta: 'Choose Advanced',
    whatsapp: WHATSAPP.advanced,
    recommended: false,
  },
];

export const priceNote = 'Prices are starting prices. Domain and hosting are paid separately in your name.';

// ------------------------------------------------------------ COMPARISON

export const comparison = {
  heading: 'Compare website packages',
  intro: 'Each package includes everything in the one before it, plus the items marked +.',
  /* values: [Starter, Standard, Advanced]. "-" means not included. */
  rows: [
    // Read from the cards above, so a price is only ever typed once.
    { label: 'Investment', values: packages.map((p) => formatINR(p.price)) },
    { label: 'Delivery', values: packages.map((p) => p.delivery) },
    {
      label: 'Best for',
      values: [
        'Getting online fast on a small budget',
        'Showing your full range and updating it yourself',
        'Taking orders, bookings or quotes online',
      ],
    },
    {
      label: 'Website pages',
      values: [
        'Home, About, Services, Gallery, Contact - up to 5 pages',
        '+ Catalogue, offers, testimonials - up to 10 pages',
        '+ Pages for your business module',
      ],
    },
    {
      label: 'Design',
      values: [
        'Clean ready layout in your logo and colours',
        'Semi-custom design in your branding',
        'Custom design for your business flow',
      ],
    },
    {
      label: 'Customer contact',
      values: [
        'WhatsApp button, call button, contact form, Google Map',
        '+ Enquiry form direct to your email',
        '+ Enquiry or order button on every item',
      ],
    },
    {
      label: 'Your items',
      values: [
        'Shown on pages (up to 20 items)',
        '+ Catalogue of up to 50 items with photos, prices and details',
        '+ Search and filters (size, type, category)',
      ],
    },
    {
      label: 'Admin panel',
      values: [
        '-',
        'Add, edit and delete items, offers and gallery yourself',
        '+ Manage orders, bookings, quotes or customers',
      ],
    },
    { label: 'Business module', values: ['-', '-', '+ 1 module of your choice'] },
    {
      label: 'AI features',
      values: ['-', '-', 'AI writes your item descriptions from just the item name'],
    },
    { label: 'Speed & Google basics', values: ['Fast mobile loading, basic SEO setup', 'Same', 'Same'] },
    {
      label: 'Launch',
      values: ['Live with SSL (secure lock), connected to your domain', 'Same', 'Same'],
    },
    {
      label: 'Handover kit',
      values: [
        'QR poster for your shop or office + login details sheet',
        '+ Video guide for your admin panel',
        '+ Video guide for your module',
      ],
    },
    { label: 'Revisions', values: ['2 rounds', '3 rounds', '3 rounds'] },
    { label: 'Free support', values: ['15 days', '30 days', '30 days'] },
    {
      label: 'Payment plan',
      values: [
        '50% start + 50% before live',
        '50% start + 50% before live',
        '40% start + 40% at demo + 20% before live',
      ],
    },
  ],
};

// --------------------------------------------------------------- MODULES

export const modules = {
  heading: 'Advanced: choose 1 business module',
  note: 'Turn your website into a working business system: an online store, a quotation system, bookings or a loyalty program.',
  items: [
    {
      id: 'store',
      name: 'Online Store',
      body: 'Cart, online payments (Razorpay), order emails and order list.',
    },
    {
      id: 'quote',
      name: 'Quotation System',
      body: 'Customers enter size or quantity and get a price estimate, or send a bulk quote request.',
    },
    {
      id: 'booking',
      name: 'Booking & Membership',
      body: 'Slot booking, member plans and renewal reminders.',
    },
    {
      id: 'loyalty',
      name: 'Loyalty & Credit',
      body: 'Reward points for customers and a digital udhaar khata.',
    },
  ],
  footnote: 'Need a second module? Ask for a quote.',
};

// ------------------------------------------------------------------ FITS

export const fits = {
  heading: 'Which website package fits your business?',
  items: [
    { business: 'Cake studio', pick: 'Standard or Advanced (Online Store)' },
    { business: 'Curtain shop', pick: 'Advanced (Quotation System)' },
    { business: 'Pottery / handmade products', pick: 'Advanced (Online Store)' },
    { business: 'Gym or studio', pick: 'Advanced (Booking & Membership)' },
    { business: 'Sweet shop', pick: 'Standard or Advanced (Loyalty & Credit)' },
    { business: 'Manufacturer / auto parts', pick: 'Advanced (Quotation System)' },
    { business: 'Service business', pick: 'Starter' },
  ],
};

// ---------------------------------------------------------------- ADD-ONS

export const addons = {
  heading: 'Website add-ons and extra features',
  toggle: 'See all add-ons and prices',
  /* price: a number in rupees, or a string when it is not a single number.
   * id and the byTier / per / pct / onRequest fields are read by the cost
   * estimator (src/lib/quote.js) — keep them in step with `price`. */
  items: [
    { id: 'page', name: 'Extra page', price: 1000 },
    { id: 'language', name: 'Extra language (e.g. Gujarati)', price: '₹3,000 / ₹5,000 / ₹8,000 (Starter / Standard / Advanced)', byTier: { starter: 3000, standard: 5000, advanced: 8000 } },
    { id: 'payments', name: 'Online payments (Starter, Standard)', price: 4000 },
    { id: 'login', name: 'Customer login', price: 5000 },
    { id: 'booking', name: 'Booking system', price: 8000 },
    { id: 'loyalty', name: 'Loyalty card', price: 12000 },
    { id: 'khata', name: 'Udhaar khata', price: 10000 },
    { id: 'items', name: 'Extra 25 items', price: 1500 },
    { id: 'upload', name: 'Content upload by me', price: '₹500 per 10 items', per: { items: 10, price: 500 } },
    { id: 'revision', name: 'Extra revision round', price: 1500 },
    { id: 'fast', name: 'Fast delivery', price: '+25% of package price', pct: 25 },
    { id: 'domain', name: 'Domain and hosting setup', price: 1000 },
    { id: 'ai_chat', name: 'AI chat assistant', price: 12000 },
    { id: 'ai_suggest', name: 'AI item suggestions', price: 8000 },
    { id: 'ai_summary', name: 'AI weekly sales summary', price: 5000 },
    { id: 'ai_desc', name: 'AI description helper (for Standard)', price: 4000 },
    { id: 'wa_alerts', name: 'WhatsApp automatic alerts', price: 'Price on request', onRequest: true },
  ],
};

// ------------------------------------------------------------ MAINTENANCE

export const care = {
  heading: 'Website maintenance plans',
  note: 'Keep your website updated, backed up and online after launch.',
  plans: [
    {
      name: 'Basic Care',
      price: 1000,
      period: 'month',
      body: 'Up to 2 hours: small text or photo updates, backup and uptime checks.',
    },
    {
      name: 'Growth Care',
      price: 2500,
      period: 'month',
      body: 'Up to 5 hours, priority replies, small new sections.',
    },
  ],
};

// ------------------------------------------------------------------- WHY

export const why = {
  heading: 'Why work with me',
  note: 'A freelance web developer in Rajkot who builds the whole system for your business, not just a page.',
  points: [
    { title: 'Built for your business type', body: 'Store, quotes, bookings or loyalty.' },
    { title: '100% yours', body: 'You own the website. No monthly platform fee.' },
    { title: 'Direct developer', body: 'You talk to the person who builds it.' },
    { title: 'Gujarati-ready', body: 'Gujarati + English version available.' },
    { title: 'QR poster included', body: 'Customers scan it at your counter.' },
    { title: 'Easy to manage', body: 'Video guide included.' },
  ],
  proofHeading: 'Websites I have built',
  /* ids from src/data/projects.js — title, image and live link come from there. */
  proofProjectIds: ['parda-studio', 'varakh', 'shree-clay-art'],
  proofLink: 'See all my work',
};

// ------------------------------------------------------------------- FAQ

export const packageFaqs = {
  heading: 'Website package FAQs',
  items: [
    {
      q: 'Are domain and hosting included?',
      a: 'They are bought in your name and paid by you yearly. I set them up for you and tell you the exact cost before we start.',
    },
    {
      q: 'How long does it take?',
      a: '5 to 22 working days depending on the package, counted from when I receive your content and the advance.',
    },
    {
      q: 'Can I upgrade later?',
      a: 'Yes. You can start with Starter and move to Standard or Advanced later. You only pay for the extra work.',
    },
    {
      q: 'Do you do digital marketing or ads?',
      a: 'No. I focus only on building your website and web system.',
    },
    {
      q: 'How do payments work?',
      a: 'Starter and Standard: 50% to start, 50% before going live. Advanced: 40% to start, 40% at demo, 20% before going live.',
    },
    {
      q: 'Can I update the website myself?',
      a: 'Yes, with Standard and Advanced. You get an admin panel and a video guide.',
    },
  ],
};

// ----------------------------------------------------------------- TERMS

export const terms = {
  heading: 'Terms and what is not included',
  termsTitle: 'Terms',
  items: [
    'Work starts after the advance and all content are received.',
    'Final payment is due before the website goes live.',
    'One revision round = one list of changes sent together.',
    'New features or design changes after approval are charged as add-ons.',
    'No reply or content for 15 days: project paused. 30 days: closed.',
    'Advance is not refundable once work has started.',
    'Free support covers bug fixes only.',
    'Full code and access are handed over after full payment.',
    'Online payments go live after your Razorpay account is approved.',
  ],
  notIncludedTitle: 'Not included',
  notIncluded:
    'Logo design, content writing and translation, photography, digital marketing and ads, paid plugins or apps, domain, hosting, payment gateway, SMS/WhatsApp and AI usage charges.',
};

// ------------------------------------------------------------- FINAL CTA

export const finalCta = {
  heading: 'Ready to take your business online?',
  subline: "Send me a message and I'll suggest the right package in minutes.",
  whatsapp: 'Chat on WhatsApp',
  pdf: 'Download PDF',
};

export const stickyBar = { label: 'Chat on WhatsApp' };
