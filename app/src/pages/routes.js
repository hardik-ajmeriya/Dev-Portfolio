/**
 * Which page a URL path shows, and how to load that page's code.
 *
 * Each page is its own JavaScript chunk, so the home page does not download
 * the cost estimator and the estimator does not download the 3D hero or the
 * contact form. main.jsx loads only the current page's chunk before
 * hydrating, and prerender.js adds a <link rel="modulepreload"> for it, so
 * the browser fetches it alongside the main script instead of after it.
 *
 * The server render (entry-server.jsx) imports the pages directly instead.
 */
export function pageForPath(path = '/') {
  const clean = path.replace(/\.html$/, '').replace(/\/+$/, '');
  if (clean === '/packages') return 'packages';
  if (clean === '/estimate') return 'estimate';
  return 'home';
}

export const pageLoaders = {
  home: () => import('./Home.jsx'),
  packages: () => import('./Packages.jsx'),
  estimate: () => import('./Estimate.jsx'),
};

/** Source file of each page, as listed in Vite's build manifest. */
export const pageSources = {
  home: 'src/pages/Home.jsx',
  packages: 'src/pages/Packages.jsx',
  estimate: 'src/pages/Estimate.jsx',
};
