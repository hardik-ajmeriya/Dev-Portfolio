/**
 * COST ESTIMATOR — the questions, features and wording on /estimate
 * ---------------------------------------------------------------
 * Prices are NOT here. Every rupee comes from packagesData.js, through
 * src/lib/quote.js, so the estimator, the /packages page and the PDF can never
 * disagree. This file only says what a visitor can pick and which package,
 * module or add-on each choice needs:
 *
 *   tier:   the lowest package that includes it          ('standard')
 *   module: an Advanced business module that covers it   ('store')
 *   addon:  an add-on id from packagesData.addons        ('login')
 *
 * A feature can have more than one route (booking: the Booking module on
 * Advanced, or the Booking add-on on Starter/Standard); the engine prices
 * every route and picks the cheapest.
 *
 * Shared by the page and by the Worker (POST /api/estimate), which
 * recalculates the price itself rather than trusting the browser's figure.
 */

export const ESTIMATE_SEO = {
  path: '/estimate',
  title: 'Website Cost Calculator - Instant Website Price Estimate | Hardik Ajmeriya',
  description:
    'How much does a website cost? Answer 4 quick questions and get an instant estimate in rupees, based on fixed website packages from Rs 15,000. Built in Rajkot for businesses across India.',
  ogTitle: 'What will your website cost? Get an instant estimate',
  ogDescription:
    'Pick your business, tick what you need and see the price in rupees in under a minute. Based on fixed packages from ₹15,000.',
  ogImageAlt: 'Hardik Ajmeriya — website cost estimator',
};

/** Step 1. `base` = features pre-ticked for that kind of business. */
export const BUSINESS_TYPES = [
  { id: 'food', name: 'Cake, bakery or food', desc: 'Menu, custom orders, delivery', base: ['catalogue', 'admin', 'store'] },
  { id: 'made-to-order', name: 'Made-to-order products', desc: 'Curtains, furniture, printing, sizes and quotes', base: ['catalogue', 'quote'] },
  { id: 'retail', name: 'Shop or handmade products', desc: 'Products with photos, prices and orders', base: ['catalogue', 'admin', 'store'] },
  { id: 'bookings', name: 'Gym, salon, clinic or studio', desc: 'Slots, appointments, memberships', base: ['booking', 'gallery'] },
  { id: 'loyalty', name: 'Sweet shop, café or restaurant', desc: 'Regular customers, offers, rewards', base: ['catalogue', 'offers', 'loyalty'] },
  { id: 'manufacturer', name: 'Manufacturer or wholesaler', desc: 'Product range, bulk enquiries, quotes', base: ['catalogue', 'enquiry', 'quote'] },
  { id: 'service', name: 'Service business', desc: 'Consultant, agency, contractor, coaching', base: ['gallery', 'reviews'] },
  { id: 'other', name: 'Something else', desc: 'Describe it and pick what you need', base: [] },
];

/** Step 3. Grouped as shown on the page. */
export const FEATURES = {
  gallery: { label: 'Photo gallery', group: 'Show your business', tier: 'starter' },
  catalogue: { label: 'Catalogue with photos and prices', group: 'Show your business', tier: 'standard' },
  offers: { label: 'Offers and announcements', group: 'Show your business', tier: 'standard' },
  reviews: { label: 'Customer reviews', group: 'Show your business', tier: 'standard' },
  search: { label: 'Search and filters', group: 'Show your business', tier: 'advanced' },

  enquiry: { label: 'Enquiry form to your email', group: 'Work with customers', tier: 'standard' },
  store: { label: 'Online store: cart, payment, orders', group: 'Work with customers', module: 'store' },
  quote: { label: 'Price calculator or quote requests', group: 'Work with customers', module: 'quote' },
  booking: { label: 'Bookings, slots or memberships', group: 'Work with customers', module: 'booking', addon: 'booking' },
  loyalty: { label: 'Loyalty points for customers', group: 'Work with customers', module: 'loyalty', addon: 'loyalty' },
  khata: { label: 'Digital udhaar khata', group: 'Work with customers', module: 'loyalty', addon: 'khata' },
  payments: { label: 'Online payments (UPI, cards)', group: 'Work with customers', addon: 'payments', coveredByModule: 'store' },
  login: { label: 'Customer login', group: 'Work with customers', addon: 'login' },

  admin: { label: 'Update items and photos yourself', group: 'Run it yourself', tier: 'standard' },
  ai_desc: { label: 'AI writes your item descriptions', group: 'Run it yourself', tier: 'advanced', addon: 'ai_desc', addonFrom: 'standard' },
  ai_chat: { label: 'AI chat assistant for customers', group: 'Run it yourself', addon: 'ai_chat' },
  ai_suggest: { label: 'AI item suggestions', group: 'Run it yourself', addon: 'ai_suggest' },
  ai_summary: { label: 'AI weekly sales summary', group: 'Run it yourself', addon: 'ai_summary' },
  wa_alerts: { label: 'Automatic WhatsApp alerts', group: 'Run it yourself', addon: 'wa_alerts' },
};

export const FEATURE_GROUPS = ['Show your business', 'Work with customers', 'Run it yourself'];

/** Always part of every package — shown so nobody pays to "add" them. */
export const ALWAYS_INCLUDED = [
  'Mobile-friendly design',
  'WhatsApp, call button and Google Map',
  'Basic Google (SEO) setup',
  'SSL secure lock',
  'QR poster for your counter',
];

/**
 * Step 2 helper. Not AI: plain phrase matching that pre-ticks features from
 * the visitor's own words. The visitor confirms every tick in step 3, so a
 * wrong guess costs nothing. Phase 2 can swap this for a model behind the
 * same interface.
 */
export const KEYWORD_RULES = [
  { re: /\b(cart|checkout|buy online|sell online|online orders?|e-?commerce|online store|shop online)\b/i, add: ['store'] },
  { re: /\b(products?|catalogues?|catalogs?|menu|items?|range|collection)\b/i, add: ['catalogue'] },
  { re: /\b(pay|payments?|upi|razorpay|advance|deposit|card)\b/i, add: ['payments'] },
  { re: /\b(book|booking|appointments?|slots?|schedule|reservations?|members?|membership)\b/i, add: ['booking'] },
  { re: /\b(measure|measurements?|sizes?|dimensions?|calculat\w*|quotes?|quotation|estimates?|bulk)\b/i, add: ['quote'] },
  { re: /\b(loyalty|points|rewards?|regular customers?)\b/i, add: ['loyalty'] },
  { re: /\b(udhaar|udhar|khata|credit|dues)\b/i, add: ['khata'] },
  { re: /\b(log ?in|accounts?|sign ?up|register|portal)\b/i, add: ['login'] },
  { re: /\b(admin|dashboard|update (it )?myself|edit (it )?myself|manage|add products myself)\b/i, add: ['admin'] },
  { re: /\b(gallery|photos?|pictures?|portfolio|work samples)\b/i, add: ['gallery'] },
  { re: /\b(reviews?|testimonials?|ratings?)\b/i, add: ['reviews'] },
  { re: /\b(offers?|discounts?|announcements?|deals?)\b/i, add: ['offers'] },
  { re: /\b(search|filters?)\b/i, add: ['search'] },
  { re: /\b(enquir(y|ies)|inquir(y|ies)|contact form)\b/i, add: ['enquiry'] },
  { re: /\b(ai|chat ?bot|assistant)\b/i, add: ['ai_chat'] },
  { re: /\b(whats ?app alerts?|notifications?|reminders?)\b/i, add: ['wa_alerts'] },
];

export const EXAMPLES = [
  'I make curtains to order. Customers enter their window size, see a price, and send the order on WhatsApp. I want to manage it myself.',
  'Home bakery. A menu with photos, customers design their cake and pay an advance online. I want to add new cakes myself.',
  'Gym or fitness studio. Members book slots, renew memberships and get reminders.',
];

/** Step 4 questions. `value` is what the engine reads. */
export const OPTIONS = {
  pages: {
    label: 'How many pages?',
    choices: [
      { id: '5', label: 'Up to 5', value: 5 },
      { id: '10', label: '6 to 10', value: 10 },
      { id: '15', label: '11 to 15', value: 15 },
      { id: '20', label: '16 or more', value: 20, discuss: 'A site with more than 15 pages is worth a short call to plan.' },
    ],
  },
  items: {
    label: 'How many products or items?',
    choices: [
      { id: '0', label: 'None', value: 0 },
      { id: '20', label: 'Up to 20', value: 20 },
      { id: '50', label: '21 to 50', value: 50 },
      { id: '100', label: '51 to 100', value: 100 },
      { id: '150', label: 'More than 100', value: 150, discuss: 'For a large catalogue we will confirm the item count on a call.' },
    ],
  },
  language: {
    label: 'Languages',
    choices: [
      { id: 'en', label: 'English only', value: 1 },
      { id: 'two', label: 'English + Gujarati or Hindi', value: 2 },
    ],
  },
  upload: {
    label: 'Who adds the items?',
    choices: [
      { id: 'me', label: 'I will add them', value: false },
      { id: 'you', label: 'Please add them for me', value: true },
    ],
  },
  domain: {
    label: 'Domain and hosting',
    choices: [
      { id: 'have', label: 'I will set them up', value: false },
      { id: 'setup', label: 'Please set them up for me', value: true },
    ],
  },
  speed: {
    label: 'When do you need it?',
    choices: [
      { id: 'normal', label: 'Normal delivery', value: false },
      { id: 'fast', label: 'As fast as possible', value: true },
    ],
  },
};

export const DEFAULT_OPTIONS = { pages: '5', items: '20', language: 'en', upload: 'me', domain: 'have', speed: 'normal' };

/** Shown under the tool. Plain answers to what people ask before trusting a number. */
export const ESTIMATE_FAQ = [
  {
    q: 'Is this the final price?',
    a: 'No. It is an estimate based on my fixed packages and add-on prices. After a short chat about your business I send a written quote, and that is the price we agree on.',
  },
  {
    q: 'How is the estimate calculated?',
    a: 'Every feature you tick needs a certain package, business module or add-on. The calculator checks all three packages and suggests the cheapest one that covers everything you picked. No guesswork and no AI pricing.',
  },
  {
    q: 'What happens after I send it?',
    a: 'Your answers reach me on WhatsApp and are saved so nothing gets lost. I reply, usually the same day, with questions or a written quote.',
  },
  {
    q: 'Are domain and hosting included?',
    a: 'They are bought in your name and paid by you yearly. I can set them up for you, and I tell you the exact cost before we start.',
  },
];
