/**
 * POST /api/estimate — saves an estimate from the cost estimator (/estimate).
 *
 *   1. validates the visitor's details and answers
 *   2. RECALCULATES the price with the same engine the page uses
 *      (src/lib/quote.js), so a figure edited in the browser is never stored
 *   3. writes the row to D1 for the admin panel
 *   4. returns a short reference (EST-12) for the WhatsApp message
 *
 * The WhatsApp message itself is sent by the visitor from their own phone;
 * the page opens it whether or not this call succeeds, so a database problem
 * can never cost a lead.
 */
import { estimate, cleanFeatures, cleanOptions } from '../src/lib/quote.js';
import { BUSINESS_TYPES, FEATURES } from '../src/data/estimateData.js';
import { checkRateLimit, sweepExpired } from './rateLimit.js';

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...extra },
  });

/** Trim, cap, and drop control characters except tab and newline. */
const clean = (value, max) =>
  String(value ?? '')
    .split('')
    .filter((ch) => {
      const c = ch.charCodeAt(0);
      return c === 9 || c === 10 || (c > 31 && c !== 127);
    })
    .join('')
    .trim()
    .slice(0, max);

export function validateEstimate(body = {}) {
  const phone = clean(body.phone, 20).replace(/\D/g, '');
  const data = {
    name: clean(body.name, 80),
    phone,
    business: clean(body.business, 120),
    // Stored as the readable name ("Made-to-order products"), which is what
    // the admin panel shows.
    businessType: BUSINESS_TYPES.find((t) => t.id === body.businessType)?.name || null,
    description: clean(body.description, 1500),
    features: cleanFeatures(body.features),
    options: cleanOptions(body.options && typeof body.options === 'object' ? body.options : {}),
    botcheck: clean(body.botcheck, 200),
  };

  if (data.botcheck) return { discard: true, data };

  const errors = [];
  if (data.name.length < 2) errors.push('name');
  // 10 digits, or 10 with a country code (91XXXXXXXXXX, up to 13 digits).
  if (phone.length < 10 || phone.length > 13) errors.push('phone');
  return { errors, data };
}

export async function handleEstimate(request, env, url) {
  if (request.method !== 'POST') return json({ success: false, message: 'Method not allowed.' }, 405);

  const origin = request.headers.get('origin') || '';
  // Same origin (scheme + host + port), plus the Vite dev server.
  const allowed = [url.origin, 'http://localhost:5173'];
  if (origin && !allowed.includes(origin)) return json({ success: false, message: 'Forbidden.' }, 403);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, message: 'Invalid request.' }, 400);
  }

  const { errors, data, discard } = validateEstimate(body);
  // Honeypot: accept and drop, so a bot learns nothing.
  if (discard) return json({ success: true, ref: '' });
  if (errors.length) return json({ success: false, message: 'Please check your name and number.', errors }, 422);

  // Same limiter as the contact form; the phone number stands in for email.
  const rate = await checkRateLimit(request, `tel:${data.phone}`, env);
  if (!rate.ok) {
    return json(
      { success: false, message: 'Too many submissions. Please message me on WhatsApp directly.', code: 'rate_limited' },
      429,
      { 'retry-after': String(rate.retryAfter) }
    );
  }

  const q = estimate(data.features, data.options);

  if (!env.DB) return json({ success: true, ref: '', stored: false });

  try {
    const result = await env.DB.prepare(
      `INSERT INTO estimates
         (name, phone, business, business_type, description, features, options,
          package, total, quote, ip_country, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        data.name,
        data.phone,
        data.business || null,
        data.businessType,
        data.description,
        JSON.stringify(data.features),
        JSON.stringify(data.options),
        q.package.id,
        q.total,
        JSON.stringify({
          featureLabels: data.features.map((id) => FEATURES[id].label),
          lines: q.lines,
          onRequest: q.onRequest,
          discuss: q.discuss,
          delivery: q.package.delivery,
          payment: q.payment,
          upgrade: q.upgrade,
        }),
        request.headers.get('cf-ipcountry') || null,
        (request.headers.get('user-agent') || '').slice(0, 300) || null
      )
      .run();

    await sweepExpired(env);
    const id = result.meta?.last_row_id;
    return json({ success: true, ref: id ? `EST-${id}` : '', stored: true, total: q.total, package: q.package.id });
  } catch (err) {
    // Most likely the migration has not been applied yet. The visitor still
    // gets WhatsApp; the error is in the Worker logs.
    console.error('Failed to save estimate', err.message);
    return json({ success: true, ref: '', stored: false });
  }
}
