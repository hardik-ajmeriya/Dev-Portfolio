import { useEffect, useState } from 'react';
import { HERO_STATS } from '../../data/home';
import { imgSrc, imgSrcSet } from '../../lib/images';
import { CursorTag, Note } from './Bits';
import { useMoney } from '../Currency';

/* The word that rotates in the headline. The first one is what the
   prerendered HTML (and so Google) sees: "Websites built around your business".
   Every word must be no wider than "business": the slot is sized to that
   word, so the line never re-wraps and nothing below it moves. */
const WORDS = ['business', 'bakery', 'factory', 'clinic', 'studio', 'store'];

/* The projects the laptop + phone cycle through. Images in public/images. */
const SLIDES = [
  {
    name: 'Parda Studio',
    desk: '/images/parda-studio.webp',
    phone: '/images/parda-studio-phone.webp',
    bg: '#FFC21A',
    icon: '₹',
    toast: 'Quote sent · ₹11,060',
    sub: 'Curtain shop · 2 min ago',
  },
  {
    name: 'VARAKH',
    desk: '/images/varakh.webp',
    phone: '/images/varakh-phone.webp',
    bg: '#FFB267',
    icon: '✓',
    toast: 'New order · Kaju Katli 1 kg',
    sub: 'Sweets brand · just now',
  },
  {
    name: 'ForgeLine OS',
    desk: '/images/forgeline-os.webp',
    phone: '',
    bg: '#A9D8C3',
    icon: '●',
    toast: 'Machine M-07 back online',
    sub: 'Factory floor · live',
  },
];
const SLIDE_MS = 4500;
const LAPTOP_SIZES = '(min-width: 1024px) 520px, 80vw';

/**
 * Hero. Text on the left, real projects on a laptop and a phone on the right.
 *
 * Two things move:
 *  - the highlighted word in the headline rotates (business → bakery →
 *    curtain shop → …), and
 *  - the devices cycle through Parda Studio, VARAKH and ForgeLine with a
 *    crossfade, the yellow block shifting colour with them. Hovering the
 *    stage pauses it; the project buttons under it switch by hand.
 *
 * Both wait for the loading screen, run on timers set up after hydration (so
 * the server render and the first browser render match), and stay still for
 * visitors who ask for reduced motion. Only opacity/transform/colour animate.
 * The device stage keeps the canvas design's proportions with percentages.
 */
export default function Hero() {
  const { symbol } = useMoney();
  const [word, setWord] = useState(0);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true); // true until we know motion is OK
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setStill(false);
    // Start once the loading screen has faded.
    const t = setTimeout(() => setStarted(true), 1900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (still || !started) return undefined;
    const t = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, [still, started]);

  useEffect(() => {
    if (still || !started || paused) return undefined;
    const t = setTimeout(() => setSlide((n) => (n + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [still, started, paused, slide]);

  const cur = SLIDES[slide];
  return (
    <section id="top" className="bg-gradient-to-b from-white to-cream">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-10 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-[88px] lg:pt-[72px]">
        <div className="text-center lg:col-span-5 lg:text-left">
          <h1 className="font-display text-[clamp(2.75rem,9vw,4rem)] leading-[1.04] tracking-[-0.025em]">
            <span className="block overflow-hidden pb-[.06em]">
              <span className="h-line block font-bold">Websites </span>
            </span>
            <span className="block overflow-hidden pb-[.06em]">
              <span className="h-line block font-light" style={{ '--i': 1 }}>
                built around{' '}
              </span>
            </span>
            <span className="block overflow-hidden pb-[.12em]">
              <span className="h-line block" style={{ '--i': 2 }}>
                <span className="font-light">your </span>
                {/* Fixed-size slot: an invisible "business" (a pseudo-element, so it
                    is not part of the heading text) holds the width and height;
                    the current word sits on top of it. */}
                <span
                  data-w={WORDS[0]}
                  className="relative inline-block overflow-hidden whitespace-nowrap align-bottom font-bold before:invisible before:content-[attr(data-w)]"
                >
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0">
                    <span
                      key={word}
                      className={`inline-block whitespace-nowrap bg-[linear-gradient(transparent_64%,#FFC21A_64%)] ${word ? 'word-in' : ''}`}
                    >
                      {WORDS[word]}
                    </span>
                  </span>
                </span>
              </span>
            </span>
          </h1>
          <p style={{ '--d': '300ms' }} className="h-fade mx-auto mt-6 max-w-[440px] text-[15px] leading-[1.65] text-[#4a4a4a] md:text-base lg:mx-0">
            I design and build the system behind it — product builders, instant quotes, bookings and an admin
            panel you actually use. You own all of it.
          </p>
          <div style={{ '--d': '420ms' }} className="h-fade mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#contact" className="btn-sun">
              Get my free quote →
            </a>
            <a href="#work" className="btn-line">
              See my work
            </a>
          </div>

          {/* Hand-drawn loop arrow pointing back at the button */}
          <div style={{ '--d': '700ms' }} className="h-fade relative hidden h-0 lg:block" aria-hidden="true">
            <svg
              data-reveal="draw"
              style={{ '--d': '2000ms' }}
              viewBox="0 0 120 80"
              className="absolute left-[150px] top-[-14px] h-[74px] w-[110px] overflow-visible"
              fill="none"
              stroke="#141414"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M108 62 C 80 70, 54 64, 58 44 C 61 30, 80 32, 76 46 C 72 60, 40 60, 26 40 C 20 30, 16 20, 14 6" />
              <path d="M6 15 L14 5 L22 14" />
              <path d="M100 18 l0 10 M95 23 l10 0" strokeWidth="1.6" />
              <path d="M112 34 l0 6 M109 37 l6 0" strokeWidth="1.4" />
            </svg>
            <Note className="absolute left-[232px] top-[30px] -rotate-[5deg]">free quote, within 24 hrs</Note>
          </div>
          <div style={{ '--d': '600ms' }} className="h-fade relative mx-auto mt-2 flex w-fit items-end gap-1 lg:hidden">
            <svg aria-hidden="true" data-reveal="draw" style={{ '--d': '1900ms' }} viewBox="0 0 70 60" className="h-[46px] w-[54px] overflow-visible" fill="none" stroke="#141414" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M64 52 C 40 56, 22 46, 26 32 C 29 22, 42 24, 38 34 C 34 44, 14 40, 10 8" /><path d="M3 15 L10 6 L17 14" /></svg>
            <Note className="-rotate-2 pb-1 text-[21px]">free quote, within 24 hrs</Note>
          </div>

          <ul style={{ '--d': '540ms' }} className="h-fade mt-8 grid grid-cols-3 rounded-2xl border border-rule bg-white text-left lg:mt-[88px]">
            {HERO_STATS.map((s, i) => (
              <li key={s.label} className={`relative px-3 py-4 sm:px-[18px] ${i ? 'border-l border-rule' : ''}`}>
                {s.circled ? (
                  <svg
                    aria-hidden="true"
                    data-reveal="draw"
                    style={{ '--d': '2300ms' }}
                    viewBox="0 0 90 50"
                    preserveAspectRatio="none"
                    className="absolute left-1 top-0.5 h-[46px] w-16 overflow-visible"
                    fill="none"
                    stroke="#e5484d"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M50 6 C 20 2, 2 14, 6 30 C 10 46, 70 50, 84 30 C 94 14, 70 2, 40 6" />
                  </svg>
                ) : null}
                <b className="block whitespace-nowrap font-display text-[17px] font-bold sm:text-[21px]">{s.circled ? `${symbol}0` : s.value}</b>
                <span className="text-[11px] text-[#5a5a5a] sm:text-xs">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Device stage: 650x540 in the design */}
        <div className="lg:col-span-7">
          <div
            className="relative mx-auto aspect-[650/540] w-full max-w-[650px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              style={{ '--d': '100ms', backgroundColor: cur.bg }}
              className="h-grow absolute bottom-[5.6%] left-[9.2%] right-0 top-0 overflow-hidden rounded-[28px_28px_28px_90px] transition-colors duration-700 lg:rounded-[36px_36px_36px_140px]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 600 500"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full opacity-[.18]"
                fill="none"
                stroke="#141414"
                strokeWidth="1.2"
              >
                <path d="M-10 380 C 120 330, 200 420, 330 360 S 520 280, 620 320" />
                <path d="M-10 420 C 130 370, 210 460, 340 400 S 530 320, 620 360" />
                <path d="M-10 460 C 140 410, 220 500, 350 440 S 540 360, 620 400" />
              </svg>
            </div>

            {/* phones: smaller note + arrow above the devices */}
            <div aria-hidden="true" style={{ '--d': '900ms' }} className="h-fade lg:hidden">
              <Note className="absolute -top-7 right-0 rotate-[3deg] text-[19px]">real projects, not mockups</Note>
            </div>
            <div aria-hidden="true" style={{ '--d': '900ms' }} className="h-fade hidden lg:block">
              <Note className="absolute -top-[34px] right-2 rotate-[4deg] text-[24px]">real projects, not mockups</Note>
              <svg
                data-reveal="draw"
                style={{ '--d': '2200ms' }}
                viewBox="0 0 90 70"
                className="absolute -top-2 right-[120px] z-[3] h-[70px] w-[90px]"
                fill="none"
                stroke="#141414"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M80 6 C 50 10, 26 26, 16 58" />
                <path d="M8 46 L16 60 L28 50" />
              </svg>
            </div>

            {/* Laptop: every project's screenshot stacked, the current one shown */}
            <div style={{ '--d': '250ms' }} className="h-fade absolute left-0 top-[13%] w-[80%]">
              <div className="lid">
                <span className="cam" aria-hidden="true" />
                <div className="relative">
                  {SLIDES.map((p, i) => (
                    <img
                      key={p.name}
                      className={`scr transition-opacity duration-700 ${i ? 'absolute inset-0 h-full' : ''} ${i === slide ? 'opacity-100' : 'opacity-0'}`}
                      src={imgSrc(p.desk)}
                      srcSet={imgSrcSet(p.desk)}
                      sizes={LAPTOP_SIZES}
                      alt={i === slide ? `${p.name} website on a laptop` : ''}
                      aria-hidden={i === slide ? undefined : 'true'}
                      width={1536}
                      height={960}
                      loading={i ? 'lazy' : 'eager'}
                      fetchpriority={i ? undefined : 'high'}
                      decoding="async"
                    />
                  ))}
                </div>
              </div>
              <div className="base" aria-hidden="true" />
            </div>

            <CursorTag label="Hardik" className="h-fade left-[38%] top-[42%] hidden [--d:1000ms] sm:block" />
            <CursorTag
              key={cur.name}
              label={`Client · ${cur.name}`}
              color="#0E8345"
              className={`left-[69%] top-[19%] hidden sm:block ${started ? 'pop' : 'h-fade [--d:1150ms]'}`}
            />

            {/* Phone: fades away for projects without a phone capture */}
            <div
              className={`hero-float absolute right-[4.6%] top-[27.8%] w-[25.8%] transition-opacity duration-700 ${cur.phone ? 'opacity-100' : 'opacity-0'}`}
            >
              <div style={{ '--d': '480ms' }} className="h-fade">
                <div className="iph">
                  <div className="in">
                    <span className="isl" aria-hidden="true" />
                    <div className="relative">
                      {SLIDES.filter((p) => p.phone).map((p, i) => (
                        <img
                          key={p.name}
                          className={`scr transition-opacity duration-700 ${i ? 'absolute inset-0 h-full' : ''} ${p.name === cur.name ? 'opacity-100' : 'opacity-0'}`}
                          src={imgSrc(p.phone)}
                          alt={p.name === cur.name ? `${p.name} on a phone` : ''}
                          aria-hidden={p.name === cur.name ? undefined : 'true'}
                          width={390}
                          height={844}
                          loading={i ? 'lazy' : 'eager'}
                          decoding="async"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification toast, changing with the project */}
            <div style={{ '--d': '750ms' }} className="h-pop absolute left-[13.8%] top-[3.7%]">
              <div
                key={cur.name}
                className="pop flex items-center gap-2.5 rounded-[14px] bg-white py-2 pl-2 pr-3 shadow-[0_16px_30px_-14px_rgba(0,0,0,.35)] sm:py-2.5 sm:pl-2.5 sm:pr-3.5"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-[9px] bg-coal text-[13px] text-white sm:h-[34px] sm:w-[34px] sm:text-[15px]"
                >
                  {cur.icon}
                </span>
                <span className="text-[11px] sm:text-xs">
                  <b className="block whitespace-nowrap font-display text-xs sm:text-[13px]">{cur.toast}</b>
                  <span className="hidden text-[#5a5a5a] sm:inline">{cur.sub}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Project switcher with a progress bar for the one showing */}
          <div style={{ '--d': '900ms' }} className="h-fade mt-4 flex justify-center gap-2" role="group" aria-label="Show project">
            {SLIDES.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={i === slide}
                onClick={() => {
                  setSlide(i);
                  setPaused(true);
                }}
                className={`relative overflow-hidden rounded-full border px-3.5 py-1.5 font-display text-xs font-medium transition-colors ${
                  i === slide ? 'border-coal bg-coal text-white' : 'border-[#e4e1d8] bg-white text-[#4a4a4a] hover:border-coal'
                }`}
              >
                {p.name}
                {i === slide && started && !still && !paused ? (
                  <span
                    key={slide}
                    aria-hidden="true"
                    className="slide-progress absolute bottom-0 left-0 h-[2px] w-full origin-left bg-sun"
                    style={{ animationDuration: `${SLIDE_MS}ms` }}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
