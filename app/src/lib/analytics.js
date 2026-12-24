/**
 * CLOUDFLARE WEB ANALYTICS, LOADED ON FIRST INTERACTION
 * ---------------------------------------------------------------
 * Cloudflare used to inject its beacon into every page automatically. That
 * script was the source of three Lighthouse warnings the site's own code does
 * not have — "Forced reflow", "Legacy JavaScript" and a short cache lifetime —
 * and part of the Total Blocking Time on a phone.
 *
 * So automatic injection is switched off in the Cloudflare dashboard (Web
 * Analytics → Manage site → "Enable with JS Snippet installation") and the
 * same beacon is loaded here, the first time the visitor scrolls, taps, types
 * or moves the mouse.
 *
 * What that costs: a visitor who leaves without touching the page at all is
 * not counted. What it keeps: everyone else, with accurate Web Vitals — the
 * beacon reads the browser's buffered performance entries, so LCP and CLS from
 * before it loaded are still reported.
 *
 * The token is public by design: it was in the page source when Cloudflare
 * injected it. If you re-create the site in Web Analytics, copy the new token
 * from Manage site.
 *
 * CSP: public/_headers already allows the script (static.cloudflareinsights.com
 * in script-src) and where it reports to (cloudflareinsights.com in
 * connect-src). A manual beacon reports there, not to /cdn-cgi/rum.
 */

const TOKEN = 'f3911a28eaa144709c582052fb7f94bd';

/**
 * GOOGLE ANALYTICS 4 — same rule: loaded on first interaction, real site only.
 *
 * GOOGLE_TAG is the ID from GA4's "Install manually" screen. Google now gives
 * a Google-tag container ID (GTM-…), loaded from gtm.js exactly as that screen
 * shows; an older G-XXXXXXXXXX measurement ID also works (gtag/js + config).
 * Empty string = Google Analytics stays off.
 *
 * Enhanced measurement (on by default in GA4) already records page views,
 * scrolls and outbound clicks — so WhatsApp (wa.me) clicks show up as
 * "click" events without any extra code here.
 *
 * CSP: public/_headers allows www.googletagmanager.com (script) and the
 * google-analytics / googletagmanager hosts it reports to.
 */
const GOOGLE_TAG = 'G-P8S951CV79';
const SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
const EVENTS = ['scroll', 'pointerdown', 'pointermove', 'keydown', 'touchstart'];

export function loadAnalyticsOnInteraction(host) {
  // Only the real site. Local builds, previews and the private hostname would
  // otherwise show up as traffic.
  if (location.hostname !== host) return;

  const load = () => {
    EVENTS.forEach((e) => window.removeEventListener(e, load));
    // Google first: the Cloudflare check below returns early when Cloudflare
    // has injected its own beacon, and GA must not be skipped with it.
    loadGoogleAnalytics();
    if (document.querySelector(`script[src^="${SRC}"]`)) return;
    const s = document.createElement('script');
    s.type = 'module'; // Cloudflare's manual-install instructions ask for this
    s.src = SRC;
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
    document.body.appendChild(s);
  };

  EVENTS.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
}

function loadGoogleAnalytics() {
  if (!/^(G|GT|GTM)-[A-Z0-9]+$/.test(GOOGLE_TAG) || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  const container = GOOGLE_TAG.startsWith('GTM-');
  // A G- ID needs its config call; a GTM- container carries its own settings.
  if (!container) window.gtag('config', GOOGLE_TAG);
  const g = document.createElement('script');
  g.async = true;
  g.src = `https://www.googletagmanager.com/${container ? 'gtm.js' : 'gtag/js'}?id=${GOOGLE_TAG}`;
  document.head.appendChild(g);
}
