/**
 * COST ESTIMATE ENGINE
 * ---------------------------------------------------------------
 * Turns what a visitor picked on /estimate into a package recommendation and
 * an itemised price, using ONLY the prices in packagesData.js.
 *
 * How it decides: it prices the same request on Starter, Standard and
 * Advanced, throws away any package that cannot do something they asked for,
 * and recommends the cheapest one left. A feature can often be covered more
 * than one way (bookings: the Booking module on Advanced, or the Booking
 * add-on on a smaller package), and every way is priced.
 *
 * Pure and deterministic: same input, same output, no AI, no network. The
 * browser uses it for the live result and the Worker runs it again on
 * submit, so the figure saved to the admin panel is never one a visitor
 * edited in their browser.
 */
import { packages, modules, addons, formatINR, comparison } from '../data/packagesData.js';
import { FEATURES, OPTIONS, DEFAULT_OPTIONS } from '../data/estimateData.js';

const TIERS = packages.map((p) => p.id); // ['starter', 'standard', 'advanced']
const tierIndex = (id) => TIERS.indexOf(id);
const ADDON = Object.fromEntries(addons.items.map((a) => [a.id, a]));
const MODULE = Object.fromEntries(modules.items.map((m) => [m.id, m]));

/** Read a step-4 answer, falling back to the default for anything unknown. */
function option(key, chosen) {
  const list = OPTIONS[key].choices;
  return list.find((c) => c.id === chosen) || list.find((c) => c.id === DEFAULT_OPTIONS[key]);
}

/** Only known feature ids, de-duplicated, in catalogue order. */
export function cleanFeatures(ids) {
  const set = new Set(Array.isArray(ids) ? ids : []);
  return Object.keys(FEATURES).filter((id) => set.has(id));
}

export function cleanOptions(raw = {}) {
  return Object.fromEntries(Object.keys(OPTIONS).map((k) => [k, option(k, raw[k]).id]));
}

/**
 * Price the request on one package. Returns null when that package cannot
 * deliver something that was asked for.
 */
function priceOn(pkg, featureIds, opts) {
  const t = tierIndex(pkg.id);
  const lines = [{ kind: 'package', label: `${pkg.name} package`, amount: pkg.price }];
  const onRequest = [];
  const covered = []; // features included in the package itself

  // ---- features that need a minimum package (no add-on route) ----------
  for (const id of featureIds) {
    const f = FEATURES[id];
    if (f.module) continue; // handled with the modules below
    if (f.tier && t >= tierIndex(f.tier)) {
      covered.push(id);
      continue;
    }
    if (f.addon) continue; // priced below
    if (f.tier) return null; // needs a bigger package
  }

  // ---- business modules ------------------------------------------------
  // Group the requested features by the module that would cover them.
  const wanted = {};
  for (const id of featureIds) {
    const m = FEATURES[id].module;
    if (m) (wanted[m] ||= []).push(id);
  }
  const moduleIds = Object.keys(wanted);
  let includedModule = null;
  const viaAddon = new Set();

  const addonCostFor = (ids) =>
    ids.every((id) => FEATURES[id].addon)
      ? ids.reduce((sum, id) => sum + ADDON[FEATURES[id].addon].price, 0)
      : Infinity;

  if (moduleIds.length) {
    if (pkg.id === 'advanced') {
      // One module is included. Include the one that would be dearest to
      // cover any other way, so the leftovers are as cheap as possible.
      includedModule = moduleIds
        .slice()
        .sort((a, b) => addonCostFor(wanted[b]) - addonCostFor(wanted[a]))[0];
    }
    for (const m of moduleIds) {
      if (m === includedModule) continue;
      if (addonCostFor(wanted[m]) !== Infinity) {
        wanted[m].forEach((id) => viaAddon.add(id));
      } else if (pkg.id === 'advanced') {
        onRequest.push(`Second business module: ${MODULE[m].name}`);
      } else {
        return null; // e.g. an online store needs Advanced
      }
    }
  }
  if (includedModule) {
    lines.push({ kind: 'module', label: `${MODULE[includedModule].name} module`, amount: 0, note: 'included' });
  }

  // ---- add-ons for features --------------------------------------------
  for (const id of featureIds) {
    const f = FEATURES[id];
    if (covered.includes(id)) continue;
    if (f.module && !viaAddon.has(id)) continue; // included module or on request
    if (f.coveredByModule && f.coveredByModule === includedModule) continue; // e.g. store includes payments
    if (!f.addon) continue;
    if (f.addonFrom && t < tierIndex(f.addonFrom)) return null; // add-on not offered on this package
    const a = ADDON[f.addon];
    if (a.onRequest) {
      onRequest.push(a.name);
      continue;
    }
    lines.push({ kind: 'addon', label: a.name.replace(/\s*\(.*\)$/, ''), amount: a.price });
  }

  // ---- size, language, help --------------------------------------------
  const pages = option('pages', opts.pages);
  const items = option('items', opts.items);

  if (items.value > pkg.limits.items && pkg.id === 'starter') return null; // a catalogue is Standard+
  if (items.value > pkg.limits.items) {
    const blocks = Math.ceil((items.value - pkg.limits.items) / 25);
    lines.push({ kind: 'addon', label: `${blocks * 25} extra items`, amount: blocks * ADDON.items.price });
  }
  if (pages.value > pkg.limits.pages) {
    const extra = pages.value - pkg.limits.pages;
    lines.push({ kind: 'addon', label: `${extra} extra pages`, amount: extra * ADDON.page.price });
  }
  if (option('language', opts.language).value > 1) {
    lines.push({ kind: 'addon', label: 'Second language (Gujarati or Hindi)', amount: ADDON.language.byTier[pkg.id] });
  }
  if (option('upload', opts.upload).value && items.value > 0) {
    const n = Math.ceil(items.value / ADDON.upload.per.items) * ADDON.upload.per.price;
    lines.push({ kind: 'addon', label: `I add your ${items.value} items for you`, amount: n });
  }
  if (option('domain', opts.domain).value) {
    lines.push({ kind: 'addon', label: 'Domain and hosting setup', amount: ADDON.domain.price });
  }
  if (option('speed', opts.speed).value) {
    lines.push({ kind: 'addon', label: `Fast delivery (+${ADDON.fast.pct}%)`, amount: Math.round((pkg.price * ADDON.fast.pct) / 100) });
  }

  const total = lines.reduce((sum, l) => sum + (l.amount || 0), 0);
  return { pkg, lines, onRequest, includedModule, total };
}

/**
 * The estimate for a set of answers.
 *
 * @returns {{
 *   package: {id, name, price, delivery}, total, totalText,
 *   lines: {kind, label, amount, note?}[], onRequest: string[],
 *   discuss: string[], payment: string, alternatives: {id, name, total}[]
 * }}
 */
export function estimate(featureIdsRaw, optsRaw) {
  const featureIds = cleanFeatures(featureIdsRaw);
  const opts = cleanOptions(optsRaw);

  const priced = packages.map((p) => priceOn(p, featureIds, opts)).filter(Boolean);
  // Cheapest wins; on a tie the bigger package, since it includes more.
  priced.sort((a, b) => a.total - b.total || tierIndex(b.pkg.id) - tierIndex(a.pkg.id));
  const best = priced[0];

  const discuss = Object.keys(OPTIONS)
    .map((k) => option(k, opts[k]).discuss)
    .filter(Boolean);
  const paymentRow = comparison.rows.find((r) => r.label === 'Payment plan');

  // A bigger package that costs only a little more is worth pointing out:
  // Advanced at +₹2,000 over Standard-plus-add-ons includes far more.
  const next = priced.find((p) => tierIndex(p.pkg.id) > tierIndex(best.pkg.id));
  const diff = next ? next.total - best.total : Infinity;
  const upgrade =
    next && diff <= Math.max(5000, best.total * 0.1)
      ? { id: next.pkg.id, name: next.pkg.name, total: next.total, diff, diffText: formatINR(diff), bestFor: next.pkg.bestFor }
      : null;

  return {
    package: { id: best.pkg.id, name: best.pkg.name, price: best.pkg.price, delivery: best.pkg.delivery },
    total: best.total,
    totalText: formatINR(best.total),
    lines: best.lines,
    onRequest: best.onRequest,
    discuss,
    payment: paymentRow ? paymentRow.values[tierIndex(best.pkg.id)] : '',
    features: featureIds,
    options: opts,
    // The other packages that could also do it, for "why not X?" answers.
    alternatives: priced.slice(1).map((p) => ({ id: p.pkg.id, name: p.pkg.name, total: p.total })),
    upgrade,
  };
}

/** Plain-text summary for WhatsApp and the admin panel. */
export function briefText(q, { name, business, businessType, description, ref } = {}) {
  const lines = [
    `Hi Hardik, I used your website cost estimator${ref ? ` (ref ${ref})` : ''}.`,
    '',
    name ? `Name: ${name}` : null,
    business ? `Business: ${business}` : null,
    businessType ? `Type: ${businessType}` : null,
    description ? `About it: ${description}` : null,
    '',
    `Suggested: ${q.package.name} package`,
    ...q.lines.filter((l) => l.kind !== 'package').map((l) => `+ ${l.label}${l.amount ? ` (${formatINR(l.amount)})` : l.note ? ` (${l.note})` : ''}`),
    ...q.onRequest.map((x) => `+ ${x} (price on request)`),
    '',
    `Estimate: ${q.totalText}${q.onRequest.length ? ' + items on request' : ''}`,
    `Delivery: ${q.package.delivery}`,
    '',
    'I understand this is an estimate, not a final quote.',
  ];
  return lines.filter((l) => l !== null).join('\n');
}
