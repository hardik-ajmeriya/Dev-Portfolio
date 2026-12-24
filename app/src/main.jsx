import { StrictMode, startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { pageForPath, pageLoaders } from './pages/routes.js';
import { SITE_URL } from './data/seo.js';
import { loadAnalyticsOnInteraction } from './lib/analytics.js';
import { initSmoothScroll } from './lib/smoothScroll.js';
import './index.css';

const container = document.getElementById('root');

// In production the HTML is prerendered at build time (see prerender.js), so
// the container already has markup and we hydrate it rather than throwing it
// away. In dev the container is empty, so we mount normally.
//
// Hydration runs inside startTransition so React can pause every few
// milliseconds and let the browser handle input and paint. Outside a
// transition, hydrating the whole page is one long uninterruptible task —
// Lighthouse measured it as most of the Total Blocking Time on a phone. The
// page is already visible (it is prerendered), so nothing waits on it; only
// event handlers attach a moment later, and React hydrates whatever the user
// interacts with first. Remix and Next.js hydrate the same way.
//
// Only the current page's code is loaded (each page is its own chunk; see
// pages/routes.js). prerender.js preloads that chunk, so this import is
// usually already in the cache by the time the main script runs.
const path = window.location.pathname;
pageLoaders[pageForPath(path)]().then(({ default: Page }) => {
  const tree = (
    <StrictMode>
      <App path={path} Page={Page} />
    </StrictMode>
  );
  if (container.hasChildNodes()) {
    startTransition(() => {
      hydrateRoot(container, tree);
    });
  } else {
    createRoot(container).render(tree);
  }
  // Eased wheel scrolling on desktop (see lib/smoothScroll.js).
  initSmoothScroll();
});

// Cloudflare Web Analytics, deferred until the visitor first interacts. See
// src/lib/analytics.js for why it is no longer injected by Cloudflare.
loadAnalyticsOnInteraction(new URL(SITE_URL).hostname);
