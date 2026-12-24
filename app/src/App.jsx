import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useEffect } from 'react';
import Loader from './components/Loader';
import { CurrencyProvider } from './components/Currency';
import { initReveal } from './lib/reveal';
import { pageForPath } from './pages/routes';

export { pageForPath };

/**
 * A few pages and no router: the page is picked from the URL path.
 *
 * `path` is passed in rather than read from `window`, because the server
 * render (prerender.js) has no window — it renders each page by path, and
 * the browser then hydrates with location.pathname. Both must pick the same
 * page or React reports a hydration mismatch.
 *
 * `Page` is the current page's component. The caller supplies it, so each
 * page can be its own JavaScript chunk (see pages/routes.js).
 */
export default function App({ path = '/', Page }) {
  const page = pageForPath(path);

  // Scroll animations. In an effect so it runs after hydration (lib/reveal.js).
  useEffect(() => {
    initReveal();
  }, []);

  return (
    <CurrencyProvider>
    <div className={`flex min-h-screen flex-col ${page === 'estimate' ? 'bg-paper' : 'bg-white'}`}>
      {/* First thing in the tab order: lets a keyboard or screen-reader user
          jump the navigation instead of tabbing through it on every visit.
          WCAG 2.4.1. Invisible until focused. */}
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      {page === 'home' ? <Loader /> : null}
      <Navbar page={page} />
      {/* The homepage clears the fixed header here; /packages and /estimate
          already pad their own heroes for it. */}
      <main id="main" tabIndex={-1} className={`flex-grow ${page === 'home' ? 'pt-[73px]' : ''}`}>
        {Page ? <Page /> : null}
      </main>
      <Footer page={page} />
      {/* Room for the fixed WhatsApp bar on phones, so it never sits on top
          of the footer. Packages.jsx renders the bar. */}
      {page === 'packages' ? <div aria-hidden="true" className="h-[84px] md:hidden" /> : null}
    </div>
    </CurrencyProvider>
  );
}
