import { useEffect, useState } from 'react';
import Wordmark from './brand/Wordmark';
import { CurrencySwitch } from './Currency';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#system', label: 'How it works' },
  { href: '#prices', label: 'Prices' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

/* Real pages. Shown in the pill on desktop after the sections, and in the menu. */
const pageLinks = [
  { href: '/packages', label: 'Packages', page: 'packages' },
  { href: '/estimate', label: 'Estimate', page: 'estimate' },
];

export default function Navbar({ page = 'home' }) {
  // On the home page the section links are in-page anchors (#work). On any
  // other page they go back to the home page first (/#work).
  const base = page === 'home' ? '' : '/';
  const sectionLinks = links.map((l) => ({ ...l, href: `${base}${l.href}` }));
  const menuLinks = [...sectionLinks, ...pageLinks];

  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-white/[.92] backdrop-blur-[10px]">
        <div className="mx-auto flex max-w-[1200px] items-center gap-7 px-5 py-3.5 md:px-8">
          <a href={page === 'home' ? '#top' : '/'} className="flex items-center">
            <Wordmark className="text-[20px] md:text-[21px]" />
            <span className="sr-only"> (Hardik Ajmeriya), home</span>
          </a>

          <nav aria-label="Main" className="mx-auto hidden gap-1.5 rounded-xl bg-cream2 p-[5px] lg:flex">
            {[...sectionLinks, pageLinks[0]].map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={l.page === page ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm transition-colors hover:bg-white ${
                  l.page === page ? 'bg-white shadow-[0_2px_6px_-2px_rgba(0,0,0,.15)]' : ''
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <CurrencySwitch className="ml-auto hidden xl:inline-flex" />
          <a href={`${base}#contact`} className="ml-auto hidden rounded-[10px] bg-coal px-[18px] py-3 font-display text-[13px] font-semibold text-white transition-colors hover:bg-black lg:ml-0 lg:inline-block">
            Start a project →
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#e4e2dc] bg-cream lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="#141414" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M3 6h12M6 12h9" />}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-white pt-[76px] transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" data-lenis-prevent className="flex h-full flex-col gap-1 overflow-y-auto px-6 pb-10 pt-6">
          {menuLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={l.page === page ? 'page' : undefined}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }}
              className={`border-b border-rule py-3.5 font-display text-[26px] transition-all duration-300 ${
                i % 2 ? 'font-light' : 'font-bold'
              } ${open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
            >
              {l.label}
            </a>
          ))}
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-[#5a5a5a]">Show prices in</span>
            <CurrencySwitch />
          </div>
          <a
            href={`${base}#contact`}
            onClick={() => setOpen(false)}
            className="mt-6 rounded-xl bg-sun p-4 text-center font-display text-base font-semibold"
          >
            Get my free quote →
          </a>
        </nav>
      </div>
    </>
  );
}
