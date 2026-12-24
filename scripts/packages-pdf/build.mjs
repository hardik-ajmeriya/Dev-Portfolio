/**
 * PACKAGES PDF — the file behind the "Download PDF" button on /packages
 * ---------------------------------------------------------------
 * Builds an A4 price list from app/src/data/packagesData.js (the same file the
 * page renders from, so prices and wording always match the website) and
 * prints it to app/public/packages.pdf. Styled like the client website plans:
 * Manrope + JetBrains Mono, ink #16151a, blue #3d5afe, serif-italic accents.
 *
 * Run it again whenever a price or feature changes:
 *
 *   cd scripts/packages-pdf
 *   npm install                     (first time only)
 *   npx playwright install chromium (first time only)
 *   npm run build
 *
 * The script prints how much room is left at the bottom of each page (mm).
 * A negative number means that page now runs into the footer: shorten the
 * text in packagesData.js or move a section in this file.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [dataPath = path.join(here, '../../app/src/data/packagesData.js'), outDir = path.join(here, '../../app/public')] =
  process.argv.slice(2);
const D = await import(pathToFileURL(path.resolve(dataPath)).href);
const { WHATSAPP, formatINR, hero, steps, packages, priceNote, comparison, modules, fits, addons, care, why, packageFaqs, terms } = D;

const DOC_NO = `HA-PK-${new Date().getFullYear()}-01`;
// The date the price list was printed; shown as "valid from".
const DATE = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const SITE = 'hardikajmeriya.com';
const EMAIL = 'hello@hardikajmeriya.com';
const PHONE = '+91 95742 55382';
const PAGES = 6;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fontDir = (p) => pathToFileURL(path.join(here, 'node_modules', p)).href;

const ICON = {
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  file: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 15h6"/>',
  rocket: '<path d="M12 3c4 2 6 6 6 10l-3 3H9l-3-3c0-4 2-8 6-10z"/><circle cx="12" cy="10" r="1.6"/>',
  cart: '<path d="M3 4h3l2 11h11l2-8H7"/><circle cx="9" cy="19" r="1.4"/><circle cx="18" cy="19" r="1.4"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  star: '<path d="M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.6 7.1 19.2 8 13.7 4 9.8 9.5 9z"/>',
  check: '<path d="M5 12l4 4 10-10"/>',
  tools: '<path d="M4 20l7-7M14 4a4 4 0 0 0 5 5l-6 6-5-5z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  lang: '<path d="M4 6h10M9 4v2c0 5-3 9-6 10M7 10c1 3 4 5 7 6"/><path d="M13 20l4-9 4 9M14.5 17h5"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2"/>',
  play: '<circle cx="12" cy="12" r="8"/><path d="M10 9l5 3-5 3z"/>',
};
const icon = (k) => `<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></span>`;

const cell = (v) => {
  if (v === '-') return '<span class="dash">—</span>';
  if (v.startsWith('+ ')) return `<b class="plus">+</b> ${esc(v.slice(2))}`;
  return esc(v);
};

const head = (first) =>
  first
    ? `<header class="top"><div><div class="brand">Hardik Ajmeriya</div><div class="sub">Websites for small businesses · Rajkot, India</div></div>
       <div class="r"><div class="kind">WEBSITE PACKAGES</div><div class="sub">No. ${DOC_NO}</div></div></header>`
    : `<header class="top"><div class="brand">Hardik Ajmeriya</div>
       <div class="r sub">Website Packages · ${DOC_NO}<br>Price list · valid from ${DATE}</div></header>`;

const foot = (n) => `<footer class="bot"><div><b>Hardik Ajmeriya</b> · ${EMAIL} · ${PHONE} · ${SITE}</div><div>Website Packages · Page ${n} of ${PAGES}</div></footer>`;

const page = (n, body) => `<section class="page">${head(n === 1)}<main>${body}</main>${foot(n)}</section>`;

const secHead = (num, title, note) =>
  `<div class="sh"><h2><span class="num">${num}</span>${title}</h2>${note ? `<span class="note">${esc(note)}</span>` : ''}</div>`;

// Serif-italic last word(s), as in the reference plan.
const accent = (text, n = 1) => {
  const words = text.split(' ');
  return `${esc(words.slice(0, -n).join(' '))} <em>${esc(words.slice(-n).join(' '))}</em>`;
};

// --------------------------------------------------------------- PAGE 1
const stepIcons = ['chat', 'file', 'rocket'];
const p1 = `
  <div class="eyebrow">WEBSITE PACKAGES · PRICE LIST ${DATE.slice(-4)}</div>
  <h1>Website packages<br><em>for every business.</em></h1>
  <p class="lead">${esc(hero.subline)}</p>
  <div class="meta">
    <div><div class="lbl">STARTING FROM</div><div class="big">${formatINR(packages[0].price)}</div><div class="sm">Starter package · fixed scope</div></div>
    <div><div class="lbl">PREPARED BY</div><div class="big">Hardik Ajmeriya</div><div class="sm">${EMAIL}<br>${PHONE}<br>${SITE}</div></div>
    <div><div class="lbl">VALID FROM</div><div class="big">${DATE}</div><div class="sm">Prices may change later; your quote is fixed once agreed</div></div>
    <div><div class="lbl">READY IN</div><div class="big">5–22 working days</div><div class="sm">After your content and advance are received</div></div>
  </div>
  ${secHead('01', 'How it works', 'From a WhatsApp chat to a live website')}
  <div class="grid3">
    ${steps.items.map((s, i) => `<div class="card">${icon(stepIcons[i])}<div class="step">STEP ${i + 1}</div><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>`).join('')}
  </div>
  <div class="band">
    <div class="bandT">Pick a package.<br>Start getting customers <em>online.</em></div>
    <div class="bandP">Three fixed packages, one optional business module, and add-ons only if you need them. Domain and hosting stay in your name.</div>
  </div>`;

// --------------------------------------------------------------- PAGE 2
const pkgCard = (p) => `
  <div class="pk${p.recommended ? ' rec' : ''}">
    ${p.recommended ? '<span class="badge">RECOMMENDED</span>' : ''}
    <h3>${esc(p.name)}</h3>
    <p class="best">${esc(p.bestFor)}</p>
    <div class="lbl">STARTING FROM</div>
    <div class="price">${formatINR(p.price)}</div>
    <div class="del">Delivery in ${esc(p.delivery)}</div>
    <ul>${p.features.map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}</ul>
    <a class="cta" href="${esc(p.whatsapp)}">${esc(p.cta)} on WhatsApp →</a>
  </div>`;
const p2 = `
  ${secHead('02', 'Website packages and prices', 'Fixed price · clear scope')}
  <div class="pks">${packages.map(pkgCard).join('')}</div>
  <p class="fine">${esc(priceNote)}</p>
  ${secHead('03', 'Which package fits your business?', 'Quick guide')}
  <div class="fits">${fits.items.map((f) => `<div><b>${esc(f.business)}</b><span>${esc(f.pick)}</span></div>`).join('')}</div>`;

// --------------------------------------------------------------- PAGE 3
const p3 = `
  ${secHead('04', 'Compare website packages', 'Everything, side by side')}
  <p class="intro">${esc(comparison.intro)}</p>
  <table class="tbl cmp">
    <thead><tr><th>FEATURE</th>${packages.map((p) => `<th class="${p.recommended ? 'hl' : ''}">${esc(p.name)}${p.recommended ? ' <span class="mini">RECOMMENDED</span>' : ''}</th>`).join('')}</tr></thead>
    <tbody>${comparison.rows.map((r) => `<tr><td><b>${esc(r.label)}</b></td>${r.values.map((v, i) => `<td class="${packages[i].recommended ? 'hl' : ''}">${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;

// --------------------------------------------------------------- PAGE 4
const modIcons = ['cart', 'calc', 'cal', 'star'];
const half = Math.ceil(addons.items.length / 2);
const addonRows = (list) => list.map((a) => `<tr><td>${esc(a.name)}</td><td class="pr">${esc(typeof a.price === 'number' ? formatINR(a.price) : a.price)}</td></tr>`).join('');
const p4 = `
  ${secHead('05', 'Business modules', 'Advanced: choose 1 module')}
  <p class="intro">${esc(modules.note)}</p>
  <div class="grid2">${modules.items.map((m, i) => `<div class="card">${icon(modIcons[i])}<h3>${esc(m.name)}</h3><p>${esc(m.body)}</p></div>`).join('')}</div>
  <p class="fine">${esc(modules.footnote)}</p>
  ${secHead('06', 'Add-ons and extra features', 'Prices in ₹')}
  <div class="addons">
    <table class="tbl ad">${addonRows(addons.items.slice(0, half))}</table>
    <table class="tbl ad">${addonRows(addons.items.slice(half))}</table>
  </div>`;

// --------------------------------------------------------------- PAGE 5
const whyIcons = ['tools', 'key', 'user', 'lang', 'qr', 'play'];
const p5 = `
  ${secHead('07', esc(care.heading), 'After launch')}
  <div class="grid2">${care.plans.map((c) => `<div class="card care"><h3>${esc(c.name)}</h3><div class="price sm">${formatINR(c.price)}<span>/${esc(c.period)}</span></div><p>${esc(c.body)}</p></div>`).join('')}</div>
  ${secHead('08', esc(why.heading), 'Direct developer · Rajkot')}
  <div class="grid3">${why.points.map((w, i) => `<div class="card">${icon(whyIcons[i])}<h3>${esc(w.title)}</h3><p>${esc(w.body)}</p></div>`).join('')}</div>
  <div class="proof">
    <div class="lbl">WEBSITES I HAVE BUILT</div>
    <div class="proofRow">
      <a href="https://parda-studio.vercel.app/"><b>Parda Studio</b><span>Curtain shop + AI stylist</span></a>
      <a href="https://varakh.vercel.app/"><b>VARAKH</b><span>Indian sweets brand</span></a>
      <a href="https://shree-clay-art.vercel.app/"><b>Shree Clay Art</b><span>Handmade pottery store</span></a>
      <a href="https://${SITE}/#work"><b>All my work</b><span>${SITE}/#work</span></a>
    </div>
  </div>`;

// --------------------------------------------------------------- PAGE 6
const p6 = `
  ${secHead('09', 'Questions clients ask', 'FAQ')}
  <div class="faq">${packageFaqs.items.map((f) => `<div><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('')}</div>
  ${secHead('10', 'Terms and what is not included', 'Please read')}
  <div class="terms">
    <ul>${terms.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <div class="ni"><b>Not included:</b> ${esc(terms.notIncluded)}</div>
  </div>
  <div class="close">
    <div class="closeT">Ready to take your<br>business <em>online?</em></div>
    <div class="closeR">
      <div>Send me a message and I’ll suggest the right package in minutes.</div>
      <a class="wa" href="${esc(WHATSAPP.general)}">Chat on WhatsApp · ${PHONE}</a>
      <div class="sm">${EMAIL} · ${SITE}/packages</div>
    </div>
  </div>`;

const css = `
${[400, 500, 700, 800].map((w) => `@font-face{font-family:Manrope;font-weight:${w};src:url(${fontDir(`@fontsource/manrope/files/manrope-latin-${w}-normal.woff2`)}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Manrope;font-weight:${w};src:url(${fontDir(`@fontsource/manrope/files/manrope-latin-ext-${w}-normal.woff2`)}) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}`).join('\n')}
@font-face{font-family:JBM;font-weight:400;src:url(${fontDir('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:JBM;font-weight:500;src:url(${fontDir('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}) format('woff2')}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#16151a;--muted:#5e5c6b;--soft:#7b7986;--line:#e6e4ec;--bg2:#f6f5f8;--acc:#3d5afe;--acc2:#eef1ff}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope,sans-serif;color:var(--ink);font-size:9.6pt;line-height:1.5}
a{color:inherit;text-decoration:none}
em{font-family:'Liberation Serif',Georgia,serif;font-style:italic;font-weight:400;color:var(--acc);letter-spacing:-.01em}
.page{width:210mm;height:297mm;padding:15mm 17mm 0;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
main{flex:1}
.top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:5mm;margin-bottom:8mm}
.brand{font-weight:700;font-size:11.5pt;letter-spacing:-.01em}
.sub{color:var(--soft);font-size:8pt;margin-top:1mm;font-weight:400}
.r{text-align:right}
.kind{font-family:JBM;font-weight:500;letter-spacing:.32em;font-size:9pt}
.bot{position:absolute;left:17mm;right:17mm;bottom:9mm;border-top:1px solid var(--line);padding-top:3.5mm;display:flex;justify-content:space-between;font-size:7.4pt;color:var(--soft)}
.bot b{color:var(--ink);font-weight:700}
.eyebrow{font-family:JBM;color:var(--acc);font-size:8pt;letter-spacing:.32em;margin-bottom:4mm}
h1{font-size:38pt;line-height:1.02;letter-spacing:-.035em;font-weight:800}
h1 em{font-size:38pt;letter-spacing:-.02em}
.lead{font-size:12.2pt;line-height:1.55;margin-top:5mm;max-width:158mm;font-weight:400}
.meta{display:grid;grid-template-columns:1fr 1.15fr 1fr 1fr;gap:6mm;border:1px solid var(--line);border-radius:4mm;padding:6mm;margin:8mm 0 9mm}
.lbl{font-family:JBM;font-size:7pt;letter-spacing:.28em;color:var(--soft);margin-bottom:2.4mm}
.big{font-weight:700;font-size:11pt;letter-spacing:-.01em}
.sm{font-size:7.8pt;color:var(--muted);margin-top:1.2mm;line-height:1.5}
.sh{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 4.5mm}
.sh h2{font-size:17.5pt;letter-spacing:-.025em;font-weight:700;display:flex;align-items:baseline;gap:4mm}
.num{font-family:JBM;color:var(--acc);font-size:9.5pt;font-weight:500;letter-spacing:0}
.note{color:var(--soft);font-size:8.2pt}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-bottom:8mm}
.grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:4mm;margin-bottom:4mm}
.card{border:1px solid var(--line);border-radius:4mm;padding:5.5mm}
.card h3{font-size:11pt;font-weight:700;letter-spacing:-.01em;margin:3mm 0 1.5mm}
.card p{color:var(--muted);font-size:8.9pt;line-height:1.55}
.ic{display:inline-flex;width:7.2mm;height:7.2mm;border-radius:2mm;background:var(--acc2);color:var(--acc);align-items:center;justify-content:center}
.ic svg{width:4mm;height:4mm}
.step{font-family:JBM;color:var(--acc);font-size:7.4pt;letter-spacing:.12em;margin-top:3mm}
.step+h3{margin-top:1mm}
.band{background:var(--ink);color:#fff;border-radius:4mm;padding:8mm 9mm;display:grid;grid-template-columns:1fr 1fr;gap:8mm;align-items:center}
.bandT{font-size:17pt;font-weight:700;letter-spacing:-.025em;line-height:1.2}
.band em{color:#9aa8ff}
.bandP{color:#cfcdd6;font-size:9.6pt;line-height:1.6}
.pks{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;align-items:stretch}
.pk{border:1px solid var(--line);border-radius:4mm;padding:6mm 5.5mm;position:relative;display:flex;flex-direction:column}
.pk h3{font-size:15pt;font-weight:700;letter-spacing:-.02em}
.best{color:var(--muted);font-size:8.6pt;margin:1.5mm 0 5mm;min-height:9mm;line-height:1.45}
.price{font-size:23pt;font-weight:800;letter-spacing:-.035em;line-height:1}
.price.sm{font-size:19pt;margin:2mm 0 2.5mm;color:var(--ink)}
.price span{font-size:9pt;font-weight:400;color:var(--muted);letter-spacing:0;margin-left:1mm}
.del{color:var(--muted);font-size:8.2pt;margin-top:2mm}
.pk ul{list-style:none;border-top:1px solid var(--line);margin-top:5mm;padding-top:4.5mm;display:grid;gap:2.6mm;flex:1;align-content:start}
.pk li{display:grid;grid-template-columns:5.4mm 1fr;gap:2mm;font-size:8.7pt;line-height:1.45}
.pk li .ic{width:4.6mm;height:4.6mm;border-radius:1.4mm;margin-top:.3mm}
.pk li .ic svg{width:3mm;height:3mm}
.cta{display:block;text-align:center;margin-top:5mm;border-radius:99px;padding:2.8mm 2mm;font-weight:700;font-size:8.3pt;background:var(--ink);color:#fff}
.rec{background:var(--ink);color:#fff;border-color:var(--ink)}
.rec .best,.rec .del{color:#c3c1cc}.rec ul{border-color:#34333b}
.rec .lbl{color:#a9a7b3}
.rec li .ic{background:#2b2c4a;color:#9aa8ff}
.rec .cta{background:var(--acc)}
.badge{position:absolute;top:-2.6mm;left:5.5mm;background:var(--acc);color:#fff;font-family:JBM;font-size:6.6pt;letter-spacing:.18em;padding:1mm 2.4mm;border-radius:99px}
.fine{color:var(--soft);font-size:8pt;margin:3.5mm 0 8mm}
.intro{font-size:10.4pt;margin:-1mm 0 4.5mm;color:var(--ink)}
.tbl{width:100%;border-collapse:collapse}
.tbl th{font-family:JBM;font-weight:400;font-size:7pt;letter-spacing:.24em;color:var(--soft);text-align:left;padding:0 3mm 2.6mm;border-bottom:1px solid var(--line)}
.tbl td{padding:2.8mm 3mm;border-bottom:1px solid var(--line);vertical-align:top;font-size:8.7pt;line-height:1.45;color:var(--muted)}
.tbl td b{color:var(--ink);font-weight:700}
.fits{display:grid;grid-template-columns:1fr 1fr;column-gap:8mm;border-top:1px solid var(--line)}
.fits div{display:flex;justify-content:space-between;gap:4mm;padding:2.6mm 0;border-bottom:1px solid var(--line);font-size:8.7pt}
.fits b{font-weight:700}.fits span{color:var(--muted);text-align:right}
.cmp th{font-family:Manrope;font-size:11pt;letter-spacing:-.01em;font-weight:700;color:var(--ink);padding:3mm}
.cmp th:first-child{font-family:JBM;font-size:7pt;letter-spacing:.24em;font-weight:400;color:var(--soft);width:31mm}
.cmp th.hl{background:var(--ink);color:#fff;border-radius:2.5mm 2.5mm 0 0}
.cmp td{font-size:8.1pt;padding:2.15mm 3mm}
.cmp td.hl{background:var(--acc2);color:var(--ink)}
.mini{font-family:JBM;font-size:5.8pt;letter-spacing:.15em;color:#9aa8ff;font-weight:400;margin-left:1mm;vertical-align:middle}
.plus{color:var(--acc)}
.dash{color:#b9b7c2}
.addons{display:grid;grid-template-columns:1fr 1fr;gap:7mm}
.ad td{padding:2.4mm 1mm;color:var(--ink);font-size:8.6pt}
.ad td.pr{text-align:right;font-family:JBM;font-size:7.8pt;white-space:normal;color:var(--ink);width:36mm}
.ad tr:first-child td{border-top:1px solid var(--line)}
.care{background:var(--bg2);border-color:var(--bg2)}
.care h3{margin-top:0}
.proof{border:1px solid var(--line);border-radius:4mm;padding:5mm 5.5mm}
.proofRow{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.proofRow a{display:block;border-left:2px solid var(--acc);padding-left:3mm}
.proofRow b{display:block;font-size:9.6pt}
.proofRow span{color:var(--muted);font-size:7.8pt}
.faq{display:grid;grid-template-columns:1fr 1fr;gap:4.5mm 8mm;margin-bottom:8mm}
.faq h3{font-size:10pt;font-weight:700;margin-bottom:1.2mm}
.faq p{color:var(--muted);font-size:8.7pt;line-height:1.5}
.terms{border:1px solid var(--line);border-radius:4mm;padding:5mm 6mm;margin-bottom:8mm}
.terms ul{columns:2;column-gap:8mm;padding-left:4mm;color:var(--muted);font-size:8.5pt;line-height:1.5}
.terms li{margin-bottom:1.6mm;break-inside:avoid}
.ni{margin-top:3mm;padding:3.5mm 4mm;border-radius:3mm;background:#fff7ec;border:1px solid #f6e6cf;font-size:8.5pt;line-height:1.5}
.close{border-top:1px solid var(--line);padding-top:7mm;display:flex;justify-content:space-between;align-items:flex-end;gap:8mm}
.closeT{font-size:21pt;font-weight:800;letter-spacing:-.03em;line-height:1.15}
.closeR{text-align:right;font-size:9pt;color:var(--muted)}
.wa{display:inline-block;margin:3mm 0 2mm;background:var(--acc);color:#fff;font-weight:700;border-radius:99px;padding:2.6mm 5mm;font-size:9pt}
`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Website Packages — Hardik Ajmeriya</title><style>${css}</style></head><body>
${[p1, p2, p3, p4, p5, p6].map((b, i) => page(i + 1, b)).join('\n')}
</body></html>`;

// The HTML is an intermediate file, kept beside this script (gitignored),
// never in public/ where it would be deployed.
fs.mkdirSync(outDir, { recursive: true });
const htmlPath = path.join(here, 'packages.html');
fs.writeFileSync(htmlPath, html);

const { chromium } = await import('playwright');
const browser = await chromium.launch();
const pg = await browser.newPage();
await pg.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
await pg.evaluate(() => document.fonts.ready);
// Report any page whose content runs into the footer.
const overflow = await pg.evaluate(() =>
  [...document.querySelectorAll('.page')].map((p, i) => {
    const main = p.querySelector('main');
    const last = [...main.children].pop();
    const foot = p.querySelector('.bot').getBoundingClientRect().top;
    return { page: i + 1, gapMm: Math.round(((foot - last.getBoundingClientRect().bottom) / 96) * 25.4) };
  })
);
for (const o of overflow) console.log(`page ${o.page}: ${o.gapMm} mm free${o.gapMm < 0 ? '  <-- OVERFLOWS, fix before using' : ''}`);
await pg.pdf({ path: path.join(outDir, 'packages.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`wrote ${path.relative(process.cwd(), path.join(outDir, 'packages.pdf'))}`);
