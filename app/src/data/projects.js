/**
 * PROJECTS
 * ---------------------------------------------------------------
 * This is the only file you edit to change the Work section.
 * Add a project by copying one object and filling it in.
 *
 * liveUrl : leave as "" until the project is deployed.
 *           An empty value renders a greyed-out "Live site" slot,
 *           which is a visible reminder to go and deploy it.
 * browser : the fake URL shown in the mockup's address bar
 *
 * images  : one OR MORE screenshots, in /public/images (.webp).
 *
 *           With one image nothing changes — the card looks exactly as it
 *           always has and no gallery UI is rendered. Add a second and a
 *           thumbnail strip appears under the frame automatically.
 *
 *             images: [
 *               { src: '/images/cureneed.webp',       caption: 'Storefront' },
 *               { src: '/images/cureneed-admin.webp', caption: 'Admin dashboard' },
 *               { src: '/images/cureneed-cart.webp',  caption: 'Checkout' },
 *             ],
 *
 *           `caption` is not decoration: it becomes the button label a screen
 *           reader announces, and it is appended to the image's alt text. Two
 *           or three words describing what the screen shows. Skip it and the
 *           gallery falls back to "screenshot 2 of 4", which works but tells
 *           a blind visitor nothing.
 *
 *           Keep every screenshot the SAME aspect ratio (the existing ones are
 *           1536x1024, 3:2). Mixed ratios make the frame jump as you click
 *           through, which is the one thing a gallery must not do.
 *
 *           Before adding files, run them through:
 *               python scripts/optimise-images.py
 *           A raw 2 MB PNG screenshot becomes a ~70 KB webp, plus 768, 320 and
 *           160px copies the page uses on phones and in thumbnails (list
 *           only the main file here — the copies are found automatically). Four projects
 *           with four raw PNGs each would put 30 MB back into the deploy —
 *           which is exactly how this repo ended up shipping 29 MB of unused
 *           images once before.
 *
 * featured: true  -> shown large at the top of the Work section (keep it to 3).
 *           false -> listed in the compact "More projects" index below,
 *                    with a hover preview on desktop and tap-to-open on mobile.
 * category: 'Websites' | 'Full-stack' | 'DevOps' (drives the index filter tabs)
 *
 * presentation:
 *   true  -> the image is already a finished mockup (it has its own
 *            browser chrome / perspective / background), so it is shown
 *            as-is with a soft float. Do NOT wrap it in more chrome.
 *   false -> a plain screenshot; the site wraps it in a browser frame
 *            and tilts it in 3D toward the cursor.
 */

export const projects = [
  {
    id: 'parda-studio',
    featured: true,
    category: 'Full-stack',
    title: 'Parda Studio — Made-to-Measure Curtains with an AI Stylist',
    description:
      'A complete system for a made-to-measure curtain business. Customers pick real fabrics, enter their window size and see a line-by-line quote (fabric, stitching, lining, track, fitting) in seconds, and an AI stylist suggests three fabrics for their room in English, Gujarati or Hindi. Behind it, an admin for the shop: leads with an AI summary and suggested reply, a quote builder that turns measured sizes into the final price and PDF, and an order board from advance to fitted. A portfolio demo with sample data.',
    images: [
      { src: '/images/parda-studio.webp', caption: 'Home with instant price' },
      { src: '/images/parda-studio-design.webp', caption: 'Design and quote studio' },
      { src: '/images/parda-studio-fabrics.webp', caption: 'Fabric shop with filters' },
      { src: '/images/parda-studio-fabric.webp', caption: 'Fabric page in three languages' },
      { src: '/images/parda-studio-quote.webp', caption: 'Line-by-line quotation' },
      { src: '/images/parda-studio-leads.webp', caption: 'Admin leads with AI summary' },
      { src: '/images/parda-studio-quote-builder.webp', caption: 'Quote builder after measuring' },
      { src: '/images/parda-studio-orders.webp', caption: 'Order board and weekly insights' },
      { src: '/images/parda-studio-mobile.webp', caption: 'Mobile website' },
      { src: '/images/parda-studio-mobile-admin.webp', caption: 'Mobile admin' },
    ],
    browser: 'parda-studio.vercel.app',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Claude API', 'PDFKit'],
    githubUrl: 'https://github.com/hardik-ajmeriya/parda-studio',
    liveUrl: 'https://parda-studio.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'forgeline-os',
    featured: true,
    category: 'Full-stack',
    title: 'ForgeLine OS — Smart Factory Floor for Auto-Part Makers',
    description:
      'A live 3D and 2D digital twin of a forging and machining plant, built for the auto-component units of Rajkot that still run on paper registers and WhatsApp. Machine status and OEE update in real time, QR job cards move each batch through the stages, a Pareto chart shows which defects cause most rejects, and one tap switches the app to Gujarati. The demo runs a simulated 23-machine plant.',
    images: [
      { src: '/images/forgeline-os.webp', caption: 'Live 3D factory floor' },
      { src: '/images/forgeline-os-machine.webp', caption: 'Machine detail and OEE' },
      { src: '/images/forgeline-os-map.webp', caption: '2D map coloured by OEE' },
      { src: '/images/forgeline-os-jobs.webp', caption: 'Job cards by stage' },
      { src: '/images/forgeline-os-qr.webp', caption: 'Printable QR job card' },
      { src: '/images/forgeline-os-quality.webp', caption: 'Quality Pareto' },
      { src: '/images/forgeline-os-mobile.webp', caption: 'Mobile view in Gujarati' },
    ],
    browser: 'forgeline-os.vercel.app',
    tech: ['React', 'Three.js (R3F)', 'Socket.io', 'Node.js', 'Express', 'MongoDB', 'Docker'],
    githubUrl: '',
    liveUrl: 'https://forgeline-os.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'northfold',
    featured: false,
    category: 'Websites',
    title: 'Northfold — Architecture Studio Website',
    description:
      'A website for an architecture practice where every house is drawn before it is built: as you scroll, a line drawing draws itself, gains dimensions, and is revealed as the finished photograph. Includes a drag-to-compare retrofit with revision clouds and an interactive materials schedule.',
    images: [
      { src: '/images/northfold.webp', caption: 'Drawing turns into the house on scroll' },
      { src: '/images/northfold-sheet.webp', caption: 'Project sheet with dimensions' },
      { src: '/images/northfold-retrofit.webp', caption: 'Existing / proposed slider' },
      { src: '/images/northfold-materials.webp', caption: 'Materials schedule' },
    ],
    browser: 'northfold.studio',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'SVG animation', 'Lenis'],
    githubUrl: 'https://github.com/hardik-ajmeriya/northfold',
    liveUrl: 'https://northfold-sable.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'varakh',
    featured: true,
    category: 'Websites',
    title: 'VARAKH — Indian Sweets Brand Landing Page',
    description:
      'A product landing page for an original Indian sweets brand. The hero swaps four sweets, each with its own colour palette, by click, auto-play or scroll; one toggle switches the whole page, prices included, between English and Gujarati; and a pinned gift box opens and fills itself compartment by compartment as you scroll.',
    images: [
      { src: '/images/varakh.webp', caption: 'Hero and product switcher' },
      { src: '/images/varakh-gujarati.webp', caption: 'One-click Gujarati' },
      { src: '/images/varakh-gift-box.webp', caption: 'Gift box that fills on scroll' },
      { src: '/images/varakh-process.webp', caption: 'How it is made timeline' },
    ],
    browser: 'varakh.in',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'i18n (EN / GU)'],
    githubUrl: 'https://github.com/hardik-ajmeriya/varakh',
    liveUrl: 'https://varakh.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'aurora-fitness',
    featured: false,
    category: 'Full-stack',
    title: 'Aurora — Strength & Movement Studio',
    description:
      'Booking platform for a Bengaluru training studio. A live class schedule enforces per-session capacity, members sign up and authenticate over JWT, and coach profiles and tiered membership plans are all served from the API.',
    images: [{ src: '/images/aurora-fitness.webp', caption: 'Home and class booking' }],
    browser: 'aurora.fit',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/hardik-ajmeriya/aurora-fitness',
    liveUrl: 'https://aurora-fitness-ten.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'ember-and-oak',
    featured: false,
    category: 'Full-stack',
    title: 'Ember & Oak — Restaurant Reservations',
    description:
      'Table reservations for a thirty-eight cover restaurant. A server-side availability engine resolves every sitting against a fixed timezone and real capacity, so a booking made from any machine lands on the slot the kitchen expects.',
    images: [{ src: '/images/ember-and-oak.webp', caption: 'Home and reservation flow' }],
    browser: 'emberandoak.co.uk',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Zod'],
    githubUrl: 'https://github.com/hardik-ajmeriya/ember-and-oak',
    liveUrl: 'https://client-three-omega-62.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'vantage-estates',
    featured: false,
    category: 'Full-stack',
    title: 'Vantage Estates — Prime Mumbai Property',
    description:
      'Property portal for a Mumbai agency. Listings across seven PIN codes are filtered and full-text searched in MongoDB, alongside area guides, agent profiles and a valuation-request flow that reaches the office as a qualified enquiry.',
    images: [{ src: '/images/vantage-estates.webp', caption: 'Home and property search' }],
    browser: 'vantageestates.in',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/hardik-ajmeriya/vantage-estates',
    liveUrl: 'https://vantage-estates-nine.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'neuralis-ai',
    featured: false,
    category: 'Full-stack',
    title: 'Neuralis — Metered AI Inference Platform',
    description:
      'An inference API sold by the request. SHA-256 hashed keys, per-project budgets enforced before spend rather than after, a bearer-auth public endpoint, and a dashboard reporting requests, p95 latency, error rate and margin.',
    images: [{ src: '/images/neuralis-ai.webp', caption: 'Landing page and usage dashboard' }],
    browser: 'neuralis.dev',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/hardik-ajmeriya/neuralis-ai',
    liveUrl: 'https://neuralis-ai-seven.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'shree-clay-art',
    featured: false,
    category: 'Full-stack',
    title: 'Shree Clay Art — Handmade Pottery Store',
    description:
      'A storefront built for a working Rajkot pottery and its real customers: a bilingual English and Gujarati catalogue, cart and checkout, WhatsApp and cash-on-delivery ordering, and delivery rules that match how the workshop actually ships.',
    images: [{ src: '/images/shree-clay-art.webp', caption: 'Storefront and product catalogue' }],
    browser: 'shreeclayart.in',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Zod'],
    githubUrl: 'https://github.com/hardik-ajmeriya/shree-clay-art',
    liveUrl: 'https://shree-clay-art.vercel.app/',
    status: 'Completed',
  },
  {
    id: 'cureneed',
    featured: false,
    category: 'Full-stack',
    title: 'CureNeed — Medicine E-commerce Platform',
    description:
      'A structured medicine management and storefront system with automated categorisation and real-time backend synchronisation, integrated into a wider medical platform.',
    images: [{ src: '/images/cureneed.webp', caption: 'Storefront and product catalogue' }],
    browser: 'cureneed.app',
    presentation: true,
    tech: ['Next.js', 'React', 'Node.js', 'Express', 'Tailwind CSS'],
    githubUrl: 'https://github.com/hardik-ajmeriya/MedCare',
    liveUrl: '',
    status: 'Completed',
  },
  {
    id: 'dcpvas',
    featured: false,
    category: 'DevOps',
    title: 'DCPVAS — CI/CD Visualiser with AI Failure Analysis',
    description:
      'Real-time visualisation of Jenkins pipeline runs with AI-assisted failure analysis. Streams build stages over SSE, processes logs deterministically and generates structured failure insights.',
    images: [{ src: '/images/dcpvas.webp', caption: 'Pipeline run visualiser' }],
    browser: 'dcpvas.dev',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Jenkins', 'SSE'],
    githubUrl: '',
    liveUrl: '',
    status: 'In development',
  },
  {
    id: 'devops-pipeline',
    featured: false,
    category: 'DevOps',
    title: 'Cloud-Native DevOps Pipeline on AWS',
    description:
      'End-to-end delivery pipeline: Terraform-provisioned EKS, GitOps deployment through Argo CD, automated builds in GitHub Actions, and OpenTelemetry-based monitoring.',
    images: [{ src: '/images/pipeline.webp', caption: 'Argo CD deployment view' }],
    browser: 'argocd.internal',
    tech: ['Terraform', 'AWS EKS', 'Argo CD', 'GitHub Actions', 'Docker'],
    githubUrl: 'https://github.com/hardik-ajmeriya/ultimate-devops-project-demo',
    liveUrl: '',
    status: 'Completed',
  },
  {
    id: 'k8s-monitoring',
    featured: false,
    category: 'DevOps',
    title: 'Kubernetes Monitoring — Prometheus & Grafana',
    description:
      'Cluster observability stack collecting and visualising pod health, CPU and memory usage, and service performance through Grafana dashboards.',
    images: [{ src: '/images/prometheus.webp', caption: 'Grafana cluster dashboard' }],
    browser: 'grafana.local',
    tech: ['Kubernetes', 'Prometheus', 'Grafana', 'Helm', 'Linux'],
    githubUrl: 'https://github.com/hardik-ajmeriya/k8s-kind-voting-app',
    liveUrl: '',
    status: 'Completed',
  },
];

export const stats = [
  { value: 13, suffix: '', label: 'Projects built end-to-end' },
  { value: 18, suffix: '+', label: 'CI/CD pipelines configured' },
  { value: 20, suffix: '+', label: 'Tools & services used' },
  { value: null, display: '<24h', label: 'Typical reply time' },
];

/**
 * Normalise a project's screenshots to a list.
 *
 * Exported and used by BOTH the Work section and scripts/build-schema.mjs, so
 * the gallery and the structured data can never disagree about which images a
 * project has. `image` (singular) is still accepted so an older entry keeps
 * working rather than rendering an empty frame.
 */
export function projectImages(project) {
  if (Array.isArray(project.images) && project.images.length) return project.images;
  if (project.image) return [{ src: project.image }];
  return [];
}
