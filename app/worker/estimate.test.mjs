/**
 * Cost estimator: the pricing engine and POST /api/estimate.
 *
 *     node worker/estimate.test.mjs
 *
 * Prices are read from packagesData.js, so these tests assert relationships
 * ("Starter + the Booking add-on") rather than hardcoding rupee amounts where
 * a price change would break them for no reason.
 */
import { estimate, briefText } from '../src/lib/quote.js';
import { packages, addons, modules } from '../src/data/packagesData.js';

const mod = (await import('./index.js')).default;

const P = Object.fromEntries(packages.map((p) => [p.id, p]));
const A = Object.fromEntries(addons.items.map((a) => [a.id, a]));

let pass = 0;
let fail = 0;
const t = async (name, fn) => {
  try {
    await fn();
    console.log('  PASS  ' + name);
    pass++;
  } catch (e) {
    console.log('  FAIL  ' + name + ' -> ' + e.message);
    fail++;
  }
};
const eq = (a, b, m) => {
  if (a !== b) throw new Error(`${m}: got ${JSON.stringify(a)} want ${JSON.stringify(b)}`);
};

console.log('=== PRICING ENGINE ===');
await t('a plain site is Starter at the package price', () => {
  const q = estimate(['gallery'], { items: '0' });
  eq(q.package.id, 'starter', 'package');
  eq(q.total, P.starter.price, 'total');
});
await t('a catalogue needs Standard', () => {
  eq(estimate(['catalogue'], {}).package.id, 'standard', 'package');
});
await t('an online store needs Advanced, with the module included at no cost', () => {
  const q = estimate(['store'], {});
  eq(q.package.id, 'advanced', 'package');
  eq(q.total, P.advanced.price, 'total');
  eq(q.lines.find((l) => l.kind === 'module').amount, 0, 'module amount');
});
await t('bookings on a small site use the add-on, not Advanced', () => {
  const q = estimate(['booking'], { items: '0' });
  eq(q.package.id, 'starter', 'package');
  eq(q.total, P.starter.price + A.booking.price, 'total');
});
await t('store + payments: payments are covered by the Online Store module', () => {
  const q = estimate(['store', 'payments'], {});
  eq(q.total, P.advanced.price, 'total');
});
await t('two modules that have no add-on route: second one is on request', () => {
  const q = estimate(['store', 'quote'], {});
  eq(q.onRequest.length, 1, 'on request count');
});
await t('with the store module included, loyalty and khata use their add-ons', () => {
  const q = estimate(['store', 'loyalty', 'khata'], {});
  // Store is included; loyalty and khata fall back to their add-ons.
  eq(q.total, P.advanced.price + A.loyalty.price + A.khata.price, 'total');
});
await t('second language is priced by package', () => {
  const q = estimate(['catalogue'], { language: 'two' });
  eq(q.total, P.standard.price + A.language.byTier.standard, 'total');
});
await t('fast delivery adds its percentage of the package price', () => {
  const q = estimate(['gallery'], { items: '0', speed: 'fast' });
  eq(q.total, P.starter.price + Math.round((P.starter.price * A.fast.pct) / 100), 'total');
});
await t('a small premium for a bigger package is offered as an upgrade', () => {
  const q = estimate(['catalogue', 'offers', 'loyalty', 'khata'], {});
  if (!q.upgrade || q.upgrade.id !== 'advanced') throw new Error('expected an Advanced upgrade hint');
});
await t('unknown features and options are ignored, never priced', () => {
  const q = estimate(['nope', '__proto__'], { pages: '999', items: 'x' });
  eq(q.features.length, 0, 'features');
  eq(q.options.pages, '5', 'pages default');
});
await t('every module id used by the estimator exists in packagesData', () => {
  ['store', 'quote', 'booking', 'loyalty'].forEach((id) => {
    if (!modules.items.some((m) => m.id === id)) throw new Error(`missing module ${id}`);
  });
});
await t('the WhatsApp brief carries the total and the reference', () => {
  const q = estimate(['catalogue'], {});
  const text = briefText(q, { name: 'Riya', ref: 'EST-9' });
  if (!text.includes('EST-9') || !text.includes(q.totalText)) throw new Error(text);
});

// ---------------------------------------------------------------- API
const inserted = [];
const fakeDb = (failInsert = false) => ({
  prepare(sql) {
    return {
      bind(...args) {
        return {
          async run() {
            if (sql.includes('INSERT INTO estimates')) {
              if (failInsert) throw new Error('no such table: estimates');
              inserted.push(args);
              return { meta: { last_row_id: 42 } };
            }
            return { meta: {} };
          },
          async first() {
            return { count: 1 }; // rate limiter: first request in the window
          },
        };
      },
    };
  },
});
const env = (db = fakeDb()) => ({
  PUBLIC_HOST: 'hardikajmeriya.com',
  DB: db,
  ASSETS: { fetch: async () => new Response('static', { status: 200 }) },
});
const post = (body, origin = 'https://hardikajmeriya.com') =>
  new Request('https://hardikajmeriya.com/api/estimate', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin },
    body: JSON.stringify(body),
  });
const valid = {
  name: 'Riya Shah',
  phone: '+91 98765 43210',
  business: 'Parda House',
  businessType: 'made-to-order',
  description: 'Curtains to order',
  features: ['catalogue', 'quote'],
  options: { language: 'two' },
};

console.log();
console.log('=== POST /api/estimate ===');
await t('GET is rejected (405)', async () => {
  const r = await mod.fetch(new Request('https://hardikajmeriya.com/api/estimate'), env());
  eq(r.status, 405, 'status');
});
await t('cross-origin POST is rejected (403)', async () => {
  const r = await mod.fetch(post(valid, 'https://evil.example'), env());
  eq(r.status, 403, 'status');
});
await t('missing name and bad phone -> 422 naming both', async () => {
  const r = await mod.fetch(post({ ...valid, name: '', phone: '123' }), env());
  const j = await r.json();
  eq(r.status, 422, 'status');
  if (!j.errors.includes('name') || !j.errors.includes('phone')) throw new Error(JSON.stringify(j.errors));
});
await t('honeypot -> 200 and nothing stored', async () => {
  inserted.length = 0;
  const r = await mod.fetch(post({ ...valid, botcheck: 'x' }), env());
  eq(r.status, 200, 'status');
  eq(inserted.length, 0, 'rows');
});
await t('valid -> stored, with a reference for WhatsApp', async () => {
  inserted.length = 0;
  const r = await mod.fetch(post(valid), env());
  const j = await r.json();
  eq(r.status, 200, 'status');
  eq(j.ref, 'EST-42', 'ref');
  eq(inserted.length, 1, 'rows');
  eq(inserted[0][1], '919876543210', 'phone stored as digits');
});
await t('the price is recalculated by the server, not taken from the browser', async () => {
  inserted.length = 0;
  await mod.fetch(post({ ...valid, total: 1, package: 'starter' }), env());
  const expected = estimate(valid.features, valid.options);
  eq(inserted[0][7], expected.package.id, 'package column');
  eq(inserted[0][8], expected.total, 'total column');
});
await t('database missing the table -> still 200, reported as not stored', async () => {
  const r = await mod.fetch(post(valid), env(fakeDb(true)));
  const j = await r.json();
  eq(r.status, 200, 'status');
  eq(j.stored, false, 'stored');
});

console.log();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
