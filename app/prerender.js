/**
 * Build-time prerender.
 *
 * Runs after both Vite builds:
 *   1. `vite build`                       -> dist/          (client bundle)
 *   2. `vite build --ssr src/entry-server.jsx` -> dist-ssr/  (server bundle)
 *   3. this script                        -> injects rendered HTML into dist/index.html
 *
 * Why: no major AI crawler (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot)
 * executes JavaScript. Without this step they receive `<div id="root"></div>`
 * and have nothing to index or cite. Googlebot does render JS, but static
 * HTML is faster and more reliable for it too.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(root, 'dist');
const templatePath = path.join(distDir, 'index.html');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

function fail(message) {
  console.error(`\n[prerender] ${message}\n`);
  process.exit(1);
}

if (!fs.existsSync(templatePath)) fail('dist/index.html not found — run `vite build` first.');
if (!fs.existsSync(ssrEntry)) fail('dist-ssr/entry-server.js not found — the SSR build did not run.');

const template = fs.readFileSync(templatePath, 'utf-8');

const PLACEHOLDER = '<div id="root"></div>';
if (!template.includes(PLACEHOLDER)) {
  fail(`could not find \`${PLACEHOLDER}\` in dist/index.html — did index.html change?`);
}

const { render } = await import(`file://${ssrEntry}`);
const assetsDir = path.join(distDir, 'assets');

/*
 * Drop the legacy .woff fallbacks.
 *
 * Fontsource's CSS lists woff2 first and woff second. Every browser that can
 * run this site supports woff2 (universal since 2016), so the .woff copies
 * are never requested — they are just ~170 KB uploaded on every deploy. The
 * @font-face rules are rewritten first so nothing points at a file that is
 * no longer there.
 *
 * This has to run before the stylesheet is inlined, so the inlined copy is
 * the cleaned one.
 */
const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
let removedWoff = 0;

for (const file of assetFiles.filter((f) => f.endsWith('.css'))) {
  const cssPath = path.join(assetsDir, file);
  const before = fs.readFileSync(cssPath, 'utf-8');
  const after = before.replace(/,\s*url\([^)]*\.woff\)\s*format\(["']woff["']\)/g, '');
  if (after !== before) fs.writeFileSync(cssPath, after);
}

for (const file of assetFiles.filter((f) => f.endsWith('.woff'))) {
  fs.rmSync(path.join(assetsDir, file));
  removedWoff += 1;
}
if (removedWoff) console.log(`[prerender] removed ${removedWoff} unused legacy .woff file(s)`);

/*
 * Preload the two fonts the first screen leans on hardest: Bricolage 800 (the
 * headline) and Inter 400 (all body copy, including the intro paragraph that
 * is the Largest Contentful Paint element on mobile).
 *
 * With the stylesheet now inlined (below) the browser discovers the other
 * faces as soon as it lays out the HTML, so they no longer wait on a CSS
 * download either. These two get a head start because they decide when the
 * first screen looks finished. The filenames are content-hashed by Vite, so
 * they are read from the build output rather than hardcoded — a hardcoded
 * name would silently stop matching on the next build.
 */
const fontFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const CRITICAL = [/^poppins-latin-700-normal.*\.woff2$/, /^poppins-latin-300-normal.*\.woff2$/, /^heebo-latin-400-normal.*\.woff2$/];

const preloads = CRITICAL.map((pattern) => fontFiles.find((f) => pattern.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ');

if (preloads) {
  console.log(`[prerender] preloading ${preloads.split('<link').length - 1} critical font file(s)`);
} else {
  console.warn('[prerender] WARNING: no critical font files matched — preload tags were not injected');
}

/*
 * Inline the stylesheet.
 *
 * Lighthouse flagged the one CSS file as render-blocking, with an estimated
 * 750 ms saving on a mid-range phone. A <link rel="stylesheet"> means nothing
 * can be painted until the browser has made a second round trip for the CSS,
 * and on a slow mobile connection that round trip is most of the cost. Inline,
 * the first response carries everything needed to draw the first screen.
 *
 * It is affordable because the whole stylesheet is ~9 KB compressed, and this
 * is a one-page site: there is no second page that would have reused a cached
 * copy. The CSP already allows it — style-src includes 'unsafe-inline' for the
 * runtime style attributes (see public/_headers). Font url()s in the CSS are
 * absolute (/assets/...), so they resolve the same from <head>.
 *
 * The file itself is deleted afterwards unless some JavaScript chunk still
 * refers to it, so a future dynamic import that needs it would keep it.
 */
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/);
if (!cssLink) fail('no stylesheet <link> found in dist/index.html — did the Vite build change?');

const cssFile = cssLink[1];
const cssPath = path.join(assetsDir, cssFile);
const css = fs.readFileSync(cssPath, 'utf-8');
if (css.includes('</style')) fail(`${cssFile} contains "</style" and cannot be inlined safely.`);

/*
 * Structured data, generated from the same data files each page renders
 * from. See scripts/build-schema.mjs for why it is derived rather than
 * written by hand in index.html.
 */
const {
  schemaScriptTag,
  buildSchema,
  packagesSchemaScriptTag,
  buildPackagesSchema,
  estimateSchemaScriptTag,
  buildEstimateSchema,
} = await import(
  '../scripts/build-schema.mjs'
);
const { PACKAGES_SEO } = await import('./src/data/packagesData.js');
const { ESTIMATE_SEO } = await import('./src/data/estimateData.js');
const { SITE_URL } = await import('./src/data/seo.js');

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Swap the home page's <head> tags for another page's. Every pattern must
 * match exactly once: if index.html changes shape, the build stops here
 * rather than shipping a page with the home page's title and canonical.
 */
function setHead(html, page) {
  const url = `${SITE_URL}${page.path}`;
  const swaps = [
    [/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(page.title)}</title>`],
    [/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttr(page.description)}" />`],
    [/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`],
    [/<meta property="og:type" content="[^"]*" \/>/, '<meta property="og:type" content="website" />'],
    [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeAttr(page.ogTitle)}" />`],
    [/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeAttr(page.ogDescription)}" />`],
    [/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`],
    [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeAttr(page.ogTitle)}" />`],
    [/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeAttr(page.ogDescription)}" />`],
    [/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`],
  ];
  let out = html;
  for (const [pattern, replacement] of swaps) {
    if (!pattern.test(out)) fail(`${page.path}: could not find ${pattern} in index.html`);
    out = out.replace(pattern, () => replacement);
  }
  // og:type "website" does not define the profile:* properties.
  return out.replace(/\s*<meta property="profile:[^"]+" content="[^"]*" \/>/g, '');
}

/**
 * The pages to prerender. Cloudflare serves dist/packages.html at /packages
 * (its default html_handling drops the .html), so no Worker code is needed.
 */
const PAGES = [
  { path: '/', file: 'index.html', schemaTag: schemaScriptTag(), schema: buildSchema() },
  {
    path: PACKAGES_SEO.path,
    file: 'packages.html',
    schemaTag: packagesSchemaScriptTag(),
    schema: buildPackagesSchema(),
    head: PACKAGES_SEO,
  },
  {
    path: ESTIMATE_SEO.path,
    file: 'estimate.html',
    schemaTag: estimateSchemaScriptTag(),
    schema: buildEstimateSchema(),
    head: ESTIMATE_SEO,
  },
];

/*
 * Preload each page's own JavaScript chunk.
 *
 * Pages are split into chunks (src/pages/routes.js) so the home page does not
 * ship the estimator and vice versa. Without a hint the browser would only
 * discover a page's chunk after the main script had downloaded and run — a
 * second round trip before hydration. A <link rel="modulepreload"> lets both
 * download together. File names come from Vite's manifest, which is deleted
 * afterwards so it is never deployed.
 */
const { pageForPath, pageSources } = await import('./src/pages/routes.js');
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) : null;
if (!manifest) fail('dist/.vite/manifest.json missing — is build.manifest set in vite.config.js?');

function chunkPreloads(pagePath) {
  const entry = Object.values(manifest).find((m) => m.isEntry);
  const seen = new Set([entry?.file]);
  const files = [];
  const walk = (key) => {
    const m = manifest[key];
    if (!m || seen.has(m.file)) return;
    seen.add(m.file);
    files.push(m.file);
    (m.imports || []).forEach(walk);
  };
  const source = pageSources[pageForPath(pagePath)];
  if (!manifest[source]) fail(`no chunk for ${source} in the Vite manifest`);
  walk(source);
  return files.map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n    ');
}

const built = [];
for (const page of PAGES) {
  const appHtml = render(page.path);
  if (!appHtml || appHtml.length < 500) {
    fail(`${page.path}: render produced only ${appHtml ? appHtml.length : 0} characters — expected the full page.`);
  }
  if (!page.schemaTag.includes('"@graph"')) {
    fail(`${page.path}: schema generation produced no @graph — structured data would ship empty.`);
  }
  const h1s = (appHtml.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${page.path}: expected exactly one <h1>, found ${h1s}.`);

  let html = page.head ? setHead(template, page.head) : template;
  html = html.replace(PLACEHOLDER, () => `<div id="root">${appHtml}</div>`);
  html = html.replace('</head>', () => `  ${page.schemaTag}\n  </head>`);
  if (preloads) html = html.replace('</head>', () => `  ${preloads}\n  </head>`);
  html = html.replace('</head>', () => `  ${chunkPreloads(page.path)}\n  </head>`);
  html = html.replace(cssLink[0], () => `<style>${css}</style>`);

  fs.writeFileSync(path.join(distDir, page.file), html);
  built.push({ ...page, html, appHtml });

  const nodeTypes = page.schema['@graph'].map((n) => (Array.isArray(n['@type']) ? n['@type'].join('+') : n['@type']));
  console.log(`[prerender] ${page.path} -> dist/${page.file}`);
  console.log(`[prerender]   structured data: ${page.schema['@graph'].length} linked nodes: ${nodeTypes.join(', ')}`);
}

const jsChunks = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'));
const stillReferenced = jsChunks.some((f) => fs.readFileSync(path.join(assetsDir, f), 'utf-8').includes(cssFile));
if (!stillReferenced) fs.rmSync(cssPath);
console.log(`[prerender] inlined ${cssFile} (${(css.length / 1024).toFixed(1)} KB)${stillReferenced ? ', kept the file: a chunk references it' : ''}`);

/*
 * Generate llms.txt.
 *
 * public/llms.txt is the hand-written part; the project list in it is built
 * from projects.js, the same way the structured data is. The hand-written
 * version had already drifted — it was missing all three featured projects —
 * and Lighthouse failed it because it contained no Markdown links, which is
 * how the llms.txt format expects resources to be listed.
 */
const { buildLlmsTxt } = await import('../scripts/build-llms.mjs');
const llmsTemplate = fs.readFileSync(path.join(root, 'public', 'llms.txt'), 'utf-8');
let llms;
try {
  llms = buildLlmsTxt(llmsTemplate);
} catch (err) {
  fail(`llms.txt: ${err.message}`);
}
fs.writeFileSync(path.join(distDir, 'llms.txt'), llms);
console.log(`[prerender] llms.txt: ${(llms.match(/\]\(https?:/g) || []).length} links`);

// Report what a non-JS crawler will now actually see.
for (const page of built) {
  const visibleText = page.html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  console.log(
    `[prerender] ${page.path}: ${page.appHtml.length.toLocaleString()} chars of HTML, crawlers see ${visibleText.length.toLocaleString()} chars of text`
  );
}

// The Vite manifest was only needed for the preload hints above.
fs.rmSync(path.join(distDir, '.vite'), { recursive: true, force: true });

// dist-ssr is a build artifact, not something to deploy.
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
