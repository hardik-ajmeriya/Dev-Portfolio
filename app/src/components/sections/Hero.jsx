import HeroCanvas from '../HeroCanvas';
import Magnetic from '../Magnetic';
import { WHATSAPP, formatINR, packages } from '../../data/packagesData';

/*
 * Written for the people who actually arrive here: business owners, mostly
 * from Instagram on a phone. Deliberately not tied to one trade — the work
 * ranges from a cake builder with live prices to an AI curtain chooser with
 * an AI admin — so it promises a site built around how THEIR business works.
 * The technical detail (MERN, AWS, CI/CD) lives further down the page, in
 * Work, Services and Tech, for the technical clients who look for it.
 *
 * Three lines of about the same length as before, so the headline keeps its
 * size and never wraps differently on a 320px phone.
 */
const HEADLINE = ['Websites built', 'around how your', 'business works.'];

// Read from the packages data so the hero can never quote a stale price.
const STARTING_PRICE = formatINR(Math.min(...packages.map((p) => p.price)));

/*
 * The entrance animation runs from CSS (.hero-line and .hero-fade in
 * index.css), so it starts at first paint.
 *
 * It used to wait for React: everything started hidden, and a `loaded` flag
 * flipped in an effect after hydration. On a slow phone that meant the hero
 * sat empty until the whole JavaScript bundle had downloaded, parsed and run.
 * The intro paragraph below is the Largest Contentful Paint element on
 * mobile, so that wait WAS the LCP — Lighthouse measured 1.9 s of "element
 * render delay" on it with nothing else in the way.
 *
 * The choreography is unchanged: same distances, durations, delays and curve.
 * --i staggers the headline lines, --d delays a block, --y is how far it rises.
 */
export default function Hero() {
  // min-h-[100svh] rather than min-h-screen: 100vh on mobile is the viewport
  // height with the browser chrome hidden, so the hero overflowed by the
  // height of the address bar and the layout jumped as that bar collapsed on
  // scroll. svh is the small viewport height — the stable one.
  return (
    <header id="top" className="relative flex min-h-[100svh] items-center px-6 pb-16 pt-28 md:px-10 md:pb-0 md:pt-0">
      <HeroCanvas />

      <div className="relative z-10 mx-auto w-full max-w-shell">
        <div className="hero-fade mb-10 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
          <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 animate-pulseDot rounded-full bg-accent2" />
          {/* One line on a phone: the "All India" part waits for a wider screen. */}
          <span>
            Custom websites &amp; web apps · Rajkot<span className="hidden sm:inline"> · All India</span>
          </span>
        </div>

        {/* A touch smaller than .hero-title's default: "around how your" is the
            widest line and must stay on one line on a 320px phone. */}
        <h1 className="hero-title text-[clamp(2.05rem,9.7vw,10rem)]">
          {HEADLINE.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <span className="hero-line block" style={{ '--i': i }}>
                {i === HEADLINE.length - 1 ? <span className="text-accent">{line}</span> : line}
              </span>
            </span>
          ))}
        </h1>

        <div
          className="hero-fade mt-14 flex flex-wrap items-end justify-between gap-x-16 gap-y-8"
          style={{ '--d': '450ms', '--y': '16px' }}
        >
          <p className="max-w-[460px] text-[17px] leading-[1.6] text-muted">
            I&rsquo;m <strong className="font-medium text-ink">Hardik Ajmeriya</strong>, a web
            developer in Rajkot. Every business works differently, so I build the features yours
            needs, from custom product builders to AI-powered admin panels. You own everything, with
            no monthly platform fee.
          </p>

          <div>
            <div className="flex flex-wrap gap-4">
              <Magnetic>
                <a href="/packages" className="btn">
                  See packages &amp; prices <span aria-hidden="true">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href={WHATSAPP.general} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Chat on WhatsApp
                </a>
              </Magnetic>
            </div>
            <p className="mt-5 font-mono text-[12px] tracking-[0.04em] text-muted">
              From {STARTING_PRICE} · Ready in 5–22 working days · Gujarati + English
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
