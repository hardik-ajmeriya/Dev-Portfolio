import { useState } from 'react';
import { useMoney, CurrencySwitch } from '../components/Currency';
import { projects, projectImages } from '../data/projects';
import { imgSrc, imgSrcSet } from '../lib/images';
import {
  WHATSAPP,
  PDF_URL,
  hero,
  packages,
  priceNote,
  comparison,
  modules,
  fits,
  addons,
  care,
  why,
  packageFaqs,
  terms,
  finalCta,
  stickyBar,
} from '../data/packagesData';

/**
 * /packages — website packages and prices, in the "parcel" design.
 *
 * Each package is a box: a shelf of boxes in the hero, what's packed inside
 * each one, a packing slip to compare them, module cartridges, an extras menu,
 * order tracking (with when you pay), warranty-style care plans and the fine
 * print on a receipt. Every price and line of text still comes from
 * src/data/packagesData.js (which also feeds the PDF and structured data);
 * this file is layout and illustration only.
 *
 * Scroll animations use data-reveal (see lib/reveal.js).
 */

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' };
const Y = '#FFC21A';
const K = '#141414';

function WhatsAppIcon({ className = 'h-4 w-4', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={color}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z" />
    </svg>
  );
}

const ICONS = {
  store: <><path d="M3 4h2l2.4 11h10.2L20 7H6.3" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></>,
  quote: <><rect x="5" y="3" width="14" height="18" rx="2" /><rect x="8" y="6" width="8" height="4" rx="1" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></>,
  booking: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M8 14h3" /></>,
  loyalty: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  box: <><path d="M3 8l9-4 9 4-9 4z" /><path d="M3 8v8l9 4 9-4V8M12 12v8" /></>,
  demo: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M10 8.5l4 2-4 2z" /></>,
  truck: <><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" /><circle cx="6" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
};
function Icon({ name, size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={K} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function Barcode({ className = 'h-8 w-[120px]' }) {
  const pat = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 3, 2, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3];
  let x = 0;
  const bars = [];
  pat.forEach((p, i) => {
    if (i % 2 === 0) bars.push(<rect key={i} x={x} y="0" width={p} height="34" fill={K} />);
    x += p + 1;
  });
  return (
    <svg viewBox={`0 0 ${x} 34`} preserveAspectRatio="none" aria-hidden="true" className={className}>
      {bars}
    </svg>
  );
}

function Note({ children, className = '' }) {
  return <span className={`whitespace-nowrap font-hand text-[24px] leading-none text-coal ${className}`}>{children}</span>;
}

/* --------------------------------------------------------------- the box
 * An open cardboard box drawn in the site's line style, with the package's
 * contents peeking out: a page (Starter), pages + catalogue + chart
 * (Standard), a cart, calendar and admin card (Advanced). */
function Box({ kind, w, h, fill }) {
  const top = 46;
  const contents = {
    starter: (
      <>
        <g transform={`translate(${w * 0.18} 4)`}>
          <rect width={w * 0.5} height="70" rx="5" fill="#fff" />
          <path d={`M8 12 H${w * 0.5 - 8} M8 22 H${w * 0.3}`} />
          <rect x="8" y="30" width={w * 0.2} height="12" rx="3" fill={Y} />
        </g>
        <g transform={`translate(${w * 0.58} 18) rotate(8)`}>
          <rect width="30" height="56" rx="7" fill="#fff" />
          <path d="M11 6 H19" />
          <rect x="6" y="14" width="18" height="10" rx="2" fill="#f5f4f0" />
        </g>
      </>
    ),
    standard: (
      <>
        <g transform={`translate(${w * 0.08} 0) rotate(-6)`}>
          <rect width={w * 0.42} height="80" rx="5" fill="#fff" />
          <path d={`M8 12 H${w * 0.42 - 8}`} />
          <g strokeWidth="1.6">
            {[0, 1].flatMap((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}${c}`}
                  x={8 + c * ((w * 0.42 - 16) / 3)}
                  y={22 + r * 24}
                  width={(w * 0.42 - 16) / 3 - 5}
                  height="18"
                  rx="3"
                  fill={['#f3d9b1', '#d8e4d0', Y][(r + c) % 3]}
                />
              ))
            )}
          </g>
        </g>
        <g transform={`translate(${w * 0.5} 8) rotate(5)`}>
          <rect width={w * 0.38} height="70" rx="5" fill="#fff" />
          <path d="M8 50 V40 M18 50 V30 M28 50 V36 M38 50 V22" strokeWidth="5" />
          <path d={`M8 12 H${w * 0.38 - 8}`} />
        </g>
      </>
    ),
    advanced: (
      <>
        <g transform={`translate(${w * 0.05} 6) rotate(-8)`}>
          <rect width="56" height="66" rx="6" fill="#fff" />
          <path d="M10 14 H46" />
          <rect x="10" y="24" width="16" height="12" rx="2" fill="#f5f4f0" />
          <rect x="30" y="24" width="16" height="12" rx="2" fill="#f5f4f0" />
          <rect x="10" y="40" width="36" height="12" rx="3" fill={Y} />
        </g>
        <g transform={`translate(${w * 0.32} -6)`}>
          <path d="M0 18 H10 L22 58 H64 L72 28 H16" fill="#fff" />
          <circle cx="28" cy="70" r="6" fill="#fff" />
          <circle cx="58" cy="70" r="6" fill="#fff" />
        </g>
        <g transform={`translate(${w * 0.62} 4) rotate(7)`}>
          <rect width="58" height="62" rx="6" fill="#fff" />
          <path d="M0 16 H58 M14 -4 V8 M44 -4 V8" />
          <rect x="10" y="26" width="10" height="9" rx="2" fill={Y} />
          <path d="M28 30 H48 M10 46 H40" />
        </g>
        <path d={`M${w * 0.9} -2 l0 12 M${w * 0.9 - 6} 4 l12 0 M${w * 0.1} 30 l0 8 M${w * 0.1 - 4} 34 l8 0`} />
      </>
    ),
  };
  return (
    <svg
      viewBox={`-30 -40 ${w + 60} ${h + top + 70}`}
      className="h-auto w-full overflow-visible"
      aria-hidden="true"
      fill="none"
      stroke={K}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="translate(0 -30)">{contents[kind]}</g>
      <path d={`M0 ${top} L-22 ${top - 26} L${w * 0.42} ${top - 30} L${w * 0.5} ${top} Z`} fill="#f0e4cf" />
      <path d={`M${w} ${top} L${w + 22} ${top - 26} L${w * 0.58} ${top - 30} L${w * 0.5} ${top} Z`} fill="#e8d8bc" />
      <rect x="0" y={top} width={w} height={h} rx="4" fill={fill} />
      <rect x={w * 0.42} y={top} width={w * 0.16} height={h * 0.45} fill={fill === Y ? '#fff' : Y} strokeWidth="1.6" />
      <path d={`M14 ${top + h - 18} H${w * 0.3} M14 ${top + h - 30} H${w * 0.22}`} strokeWidth="1.6" />
      <path d={`M${w - 34} ${top + h - 34} l8 8 l8 -8 M${w - 26} ${top + h - 26} v-14`} strokeWidth="1.6" />
    </svg>
  );
}

const KINDS = ['starter', 'standard', 'advanced'];
const BOX_SIZE = [
  [140, 100],
  [178, 124],
  [216, 150],
];

/** Which box a "fits" suggestion points at: Starter, Standard or Advanced. */
const tierOf = (pick) => (pick.startsWith('Starter') ? 0 : pick.startsWith('Standard') ? 1 : 2);
const days = (p) => p.delivery.replace(/-/g, '–');

// ------------------------------------------------------------------- HERO

function Hero() {
  const { money } = useMoney();
  const [biz, setBiz] = useState(0);
  const choice = fits.items[biz];
  const rec = tierOf(choice.pick);

  return (
    <header id="top" className="border-b border-rule bg-cream pt-[73px]">
      <div className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-10 text-center md:px-8 md:pb-16 md:pt-16">
        <h1 className="font-display">
          <span className="h-fade inline-flex items-center gap-2 font-sans text-xs font-normal uppercase tracking-[.08em] text-[#5a5a5a] [--hd:0s]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#22c55e]" />
            Website packages · delivered worldwide
          </span>
          <span className="mx-auto mt-4 block max-w-[900px] text-[clamp(2.3rem,6vw,3.6rem)] leading-[1.06] tracking-[-0.025em]">
            <span className="block overflow-hidden pb-[.08em]">
              <span className="h-line block [--hd:0s]">
                <span className="font-light">Pick the right </span>
                <span className="bg-[linear-gradient(transparent_64%,#FFC21A_64%)] font-bold">website package</span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[.08em]">
              <span className="h-line block font-bold [--hd:0s] [--i:1]">for your business.</span>
            </span>
          </span>
        </h1>
        <p className="h-fade mx-auto mt-5 max-w-[560px] text-base leading-[1.65] text-[#4a4a4a] [--d:250ms] [--hd:0s]">
          {hero.subline} Each box comes packed with everything the one before it has — and a little more.
        </p>

        {/* the shelf */}
        <div className="relative mx-auto mt-8 flex max-w-[900px] items-end justify-center gap-1 pb-7 sm:gap-6 md:mt-12 md:gap-14">
          <span aria-hidden="true" className="absolute inset-x-[-12px] bottom-[18px] h-3 rounded-md bg-[#e9e3d6] shadow-[0_14px_22px_-14px_rgba(0,0,0,.35)] md:inset-x-[4%]" />
          <Note className="absolute left-[6%] top-0 hidden -rotate-6 md:block">small &amp; quick</Note>
          <Note className="absolute -top-8 right-[20%] hidden rotate-[5deg] md:block">the full system</Note>
          {packages.map((p, i) => (
            <a
              key={p.id}
              href={`#box-${p.id}`}
              style={{ '--d': `${300 + i * 140}ms`, '--hd': '0s', width: `${BOX_SIZE[i][0] + 60}px` }}
              className={`h-pop relative z-[1] block max-w-[32%] transition-transform duration-300 hover:-translate-y-1.5 ${
                rec === i ? 'drop-shadow-[0_18px_18px_rgba(0,0,0,.18)]' : ''
              }`}
            >
              <Box kind={KINDS[i]} w={BOX_SIZE[i][0]} h={BOX_SIZE[i][1]} fill={i === 1 ? Y : '#fff'} />
              <span
                className={`absolute bottom-10 right-[-14px] z-[2] rotate-[9deg] rounded-[10px_4px_4px_10px] border-[1.5px] border-coal py-1.5 pl-4 pr-2 text-left shadow-[0_10px_18px_-10px_rgba(0,0,0,.4)] md:bottom-14 md:right-[-60px] md:py-2.5 md:pl-[22px] md:pr-3.5 ${
                  i === 2 ? 'bg-coal text-white' : 'bg-white text-coal'
                }`}
              >
                <span aria-hidden="true" className="absolute left-[6px] top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full border-[1.5px] border-current md:left-2 md:h-[7px] md:w-[7px]" />
                <span className="block font-display text-[11px] font-semibold uppercase tracking-[.04em] opacity-80 md:text-xs">{p.name}</span>
                <b className="block font-display text-[12px] tracking-[-0.02em] md:text-2xl">{money(p.price)}</b>
                <span className="hidden text-[11px] opacity-75 md:block">{days(p).replace(' working', '')}</span>
              </span>
            </a>
          ))}
        </div>

        {/* "I run a…" picker */}
        <div className="h-fade mt-4 [--d:700ms] [--hd:0s] md:mt-6">
          <p className="mb-3 font-display text-sm font-semibold">I run a…</p>
          <div className="flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Your type of business">
            {fits.items.map((f, i) => (
              <button
                key={f.business}
                type="button"
                role="radio"
                aria-checked={biz === i}
                onClick={() => setBiz(i)}
                className={`rounded-full border px-3.5 py-2 text-[13px] transition-colors ${
                  biz === i ? 'border-coal bg-coal text-white' : 'border-[#e4e1d8] bg-white hover:border-coal'
                }`}
              >
                {f.business}
              </button>
            ))}
          </div>
          <a
            href={`#box-${packages[rec].id}`}
            aria-live="polite"
            className="mt-4 inline-flex items-center gap-2.5 rounded-[14px] border border-rule bg-white py-2.5 pl-2.5 pr-3.5 text-left shadow-[0_14px_26px_-16px_rgba(0,0,0,.35)]"
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[10px] font-display font-bold ${
                rec === 2 ? 'bg-coal text-sun' : rec === 1 ? 'bg-sun' : 'bg-cream2'
              }`}
            >
              {packages[rec].name[0]}
            </span>
            <span className="text-[13px]">
              <b className="block font-display text-sm">
                {choice.business}: {choice.pick}
              </b>
              <span className="text-[#5a5a5a]">See what&rsquo;s in the {packages[rec].name} box ↓</span>
            </span>
          </a>
        </div>
        <Note className="absolute right-10 top-28 hidden rotate-6 text-left lg:block">
          fixed price,
          <br />
          no surprises ✓
        </Note>
      </div>
    </header>
  );
}

// --------------------------------------------------- WHAT'S INSIDE EACH BOX

function Inside() {
  const { money, currency } = useMoney();
  return (
    <section id="packages" aria-labelledby="inside-title" className="scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-20 md:px-8 lg:pt-[110px]">
        <div className="mb-8 grid items-end gap-5 lg:mb-12 lg:grid-cols-12 lg:gap-8">
          <h2 id="inside-title" data-reveal="" className="sec-h lg:col-span-7">
            <span className="font-light">What&rsquo;s </span>
            <span className="font-bold">inside each box</span>
          </h2>
          <p data-reveal="" style={{ '--d': '120ms' }} className="text-[15px] leading-[1.65] text-[#4a4a4a] lg:col-span-4 lg:col-start-9">
            Each box sits on top of the one before it. <span className="rounded bg-[#fff8dc] px-1.5">Yellow</span> = new in
            this box.
          </p>
          <div data-reveal="" className="flex flex-wrap items-center gap-3 lg:col-span-12">
            <CurrencySwitch />
            {currency !== 'INR' ? <span className="text-xs text-[#6a6a6a]">Prices are approximate, converted from INR.</span> : null}
          </div>
        </div>

        <div className="relative grid items-end gap-8 md:grid-cols-3 md:gap-5">
          <Note className="absolute -top-9 left-[36%] hidden -rotate-[5deg] md:block">most shops pick this one</Note>
          {packages.map((p, i) => {
            const base = i > 0 ? p.features.find((f) => f.startsWith('Everything')) : null;
            const items = p.features.filter((f) => f !== base);
            const footSkin = ['bg-cream2 text-coal', 'bg-sun text-coal', 'bg-coal text-white'][i];
            return (
              <article id={`box-${p.id}`} key={p.id} aria-labelledby={`pkg-${p.id}`} data-reveal="" style={{ '--d': `${i * 120}ms` }} className="scroll-mt-28">
                <ul className="flex flex-col gap-2">
                  {[...items].reverse().map((f) => {
                    const isSupport = /support/i.test(f);
                    const isModule = /module/i.test(f);
                    const isNew = i > 0 && !isSupport;
                    return (
                      <li
                        key={f}
                        className={`rounded-[14px] border px-3.5 py-3 font-display text-[13px] font-medium ${
                          isModule ? 'border-coal bg-coal text-white' : isNew ? 'border-[#f5d76b] bg-[#fff8dc]' : 'border-rule bg-white'
                        }`}
                      >
                        {isNew ? <span aria-hidden="true">+ </span> : null}
                        {f}
                      </li>
                    );
                  })}
                  {base ? (
                    <li className="rounded-[14px] border border-dashed border-[#d6d2c6] bg-cream2 px-3.5 py-3 text-center text-xs text-[#5a5a5a]">{base}</li>
                  ) : null}
                </ul>
                <div className={`mt-2.5 flex items-center justify-between gap-3 rounded-[20px] px-5 py-[18px] ${footSkin}`}>
                  <span>
                    <h3 id={`pkg-${p.id}`} className="font-display text-lg font-bold">
                      {p.name}
                      <span className="sr-only"> website package</span>
                    </h3>
                    <span className="text-xs opacity-75">Delivery in {days(p)}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-[10px] uppercase tracking-[.08em] opacity-70">Starting from</span>
                    <b className="font-display text-[26px] tracking-[-0.02em]">{money(p.price)}</b>
                  </span>
                </div>
                <p className="mt-2 px-1 text-[13px] text-[#5a5a5a]">{p.bestFor}</p>
                <a
                  href={p.whatsapp}
                  {...EXTERNAL}
                  className={`mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl p-3.5 font-display text-sm font-semibold transition ${
                    i === 1 ? 'bg-coal text-white hover:bg-black' : i === 2 ? 'bg-sun text-coal hover:brightness-95' : 'border border-[#e0ded7] bg-white hover:border-coal'
                  }`}
                >
                  <WhatsAppIcon /> {p.cta}
                  <span className="sr-only"> on WhatsApp</span>
                </a>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#5a5a5a]">{priceNote}</p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------- PACKING SLIP

function Cell({ v, hl }) {
  const base = `px-3 py-2.5 align-top md:px-4 ${hl ? 'bg-[#fff8dc]' : ''}`;
  if (v === '-') return <td className={`${base} text-center text-[#c4c0b5]`}><span aria-label="Not included">—</span></td>;
  if (v.startsWith('+ ')) {
    return (
      <td className={base}>
        <span aria-hidden="true" className="mr-1.5 inline-flex h-4 w-4 items-center justify-center rounded-[5px] bg-sun align-[1px] text-[11px] font-bold">
          +
        </span>
        {v.slice(2)}
      </td>
    );
  }
  return <td className={base}>{v}</td>;
}

function PackingList() {
  const { money } = useMoney();
  return (
    <section aria-labelledby="compare-title">
      <div className="mx-auto grid max-w-[1200px] items-start gap-8 px-5 pb-8 pt-20 md:px-8 lg:grid-cols-12 lg:gap-12 lg:pt-[100px]">
        <div data-reveal="left" className="lg:sticky lg:top-28 lg:col-span-4">
          <h2 id="compare-title" className="sec-h">
            <span className="font-bold">Packing list</span>
            <br />
            <span className="font-light">side by side</span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#4a4a4a]">{comparison.intro} Nothing hidden, nothing extra on the bill.</p>
          <div className="relative mt-10 hidden h-[120px] w-[220px] lg:block" aria-hidden="true">
            <svg data-reveal="draw" style={{ '--d': '300ms' }} viewBox="0 0 200 110" className="absolute h-[110px] w-[200px] overflow-visible" fill="none" stroke={K} strokeWidth="1.6" strokeLinecap="round">
              <path d="M10 10 C 60 20, 120 30, 180 90" />
              <path d="M166 88 L181 92 L180 76" />
            </svg>
            <Note className="absolute left-0 top-10 -rotate-[4deg]">check it twice</Note>
          </div>
        </div>

        <div data-reveal="" className="overflow-hidden rounded-md border border-[#e4e1d8] bg-white shadow-[0_30px_60px_-40px_rgba(0,0,0,.4)] lg:col-span-8">
          <div className="flex items-center justify-between border-b-[1.5px] border-coal px-4 py-4">
            <span>
              <b className="font-mono text-xs tracking-[.12em]">PACKING SLIP</b>
              <br />
              <span className="font-mono text-[11px] text-[#6a6a6a]">{comparison.heading}</span>
            </span>
            <Barcode className="h-8 w-[90px] md:w-[120px]" />
          </div>
          <div className="hidden md:block">
            <table className="w-full border-collapse text-[13px] leading-[1.45]">
              <thead>
                <tr className="border-b-[1.5px] border-coal font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">
                  <th scope="col" className="px-3 py-3 text-left font-normal md:px-4">Item</th>
                  {packages.map((p, i) => (
                    <th key={p.id} scope="col" className={`px-3 py-3 text-left font-normal md:px-4 ${i === 1 ? 'bg-[#fff8dc] text-coal' : ''}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows
                  .map((r) => (r.label === 'Investment' ? { ...r, values: packages.map((p) => money(p.price)) } : r))
                  .map((r) => (
                  <tr key={r.label} className="border-b border-dashed border-[#e2dfd6]">
                    <th scope="row" className="px-3 py-2.5 text-left align-top font-medium text-[#5a5a5a] md:px-4">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <Cell key={i} v={v} hl={i === 1} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* phones: one card per line, no sideways scrolling */}
          <div className="md:hidden">
            <div className="grid grid-cols-3 gap-2 border-b-[1.5px] border-coal px-3 py-2.5 font-mono text-[10px] uppercase tracking-[.08em] text-[#6a6a6a]">
              {packages.map((p, i) => (
                <span key={p.id} className={`rounded px-1 text-center ${i === 1 ? 'bg-[#fff8dc] text-coal' : ''}`}>
                  {p.name}
                </span>
              ))}
            </div>
            <dl>
              {comparison.rows
                .map((r) => (r.label === 'Investment' ? { ...r, values: packages.map((p) => money(p.price)) } : r))
                .map((r) => (
                  <div key={r.label} className="border-b border-dashed border-[#e2dfd6] px-3 py-3">
                    <dt className="mb-1.5 text-xs font-semibold text-[#5a5a5a]">{r.label}</dt>
                    <dd className="grid grid-cols-3 gap-2 text-[12px] leading-[1.4]">
                      {r.values.map((v, i) => (
                        <span key={i} className={`rounded-md px-1.5 py-1 ${i === 1 ? 'bg-[#fff8dc]' : ''} ${v === '-' ? 'text-center text-[#c4c0b5]' : ''}`}>
                          {v === '-' ? '—' : v.startsWith('+ ') ? (
                            <>
                              <b className="text-[#b8860b]">+ </b>
                              {v.slice(2)}
                            </>
                          ) : (
                            v
                          )}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

// --------------------------------------------------- MODULE CARTRIDGES

function Modules() {
  return (
    <section aria-labelledby="modules-title">
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-20 md:px-8 lg:pt-[100px]">
        <div className="rounded-[32px] border border-rule bg-cream px-5 py-8 md:px-14 md:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div data-reveal="left" className="lg:col-span-5">
              <span className="inline-block rounded-full bg-coal px-2.5 py-[5px] text-[11px] font-semibold uppercase tracking-[.08em] text-sun">Advanced box only</span>
              <h2 id="modules-title" className="mt-4 font-display text-[clamp(1.9rem,5vw,2.5rem)] leading-[1.1]">
                <span className="font-light">Plug in </span>
                <span className="font-bold">1 business module</span>
              </h2>
              <p className="mb-5 mt-3.5 text-[15px] leading-[1.65] text-[#4a4a4a]">
                {modules.note} {modules.footnote}
              </p>
              <div className="flex justify-center" aria-hidden="true">
                <svg viewBox="0 0 260 230" className="w-[220px] overflow-visible md:w-[290px]" fill="none" stroke={K} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M30 70 L130 30 L230 70 L130 110 Z" fill="#e8d8bc" />
                  <path d="M30 70 V170 L130 210 V110 Z" fill="#fff" />
                  <path d="M230 70 V170 L130 210 V110 Z" fill="#f0e4cf" />
                  <path d="M60 112 L100 128 V150 L60 134 Z" fill={Y} />
                  <path d="M68 124 L92 134" strokeWidth="1.6" />
                  <path d="M150 140 l18 -7 M150 152 l30 -12 M150 164 l22 -9" strokeWidth="1.6" />
                  <text x="56" y="182" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={K} stroke="none" transform="rotate(22 56 182)">
                    MODULE SLOT
                  </text>
                </svg>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {modules.items.map((m, i) => (
                <li
                  key={m.id}
                  data-reveal=""
                  style={{ '--d': `${i * 100}ms` }}
                  className="relative rounded-[14px_14px_18px_18px] border-[1.5px] border-coal bg-white px-[18px] pb-4 pt-5 shadow-[0_6px_0_#141414] before:absolute before:left-1/2 before:top-[-1.5px] before:-ml-[22px] before:h-2 before:w-11 before:rounded-b-lg before:border-[1.5px] before:border-t-0 before:border-coal before:bg-cream before:content-['']"
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border-[1.5px] border-coal bg-sun">
                      <Icon name={m.id} />
                    </span>
                    <h3 className="font-display text-base font-bold">{m.name}</h3>
                  </div>
                  <p className="text-[13px] leading-[1.6] text-[#4a4a4a]">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------- EXTRAS MENU

function addonPrice(a, money) {
  if (typeof a.price === 'number') return money(a.price);
  if (a.byTier) return `${money(a.byTier.starter)} / ${money(a.byTier.standard)} / ${money(a.byTier.advanced)} (Starter / Standard / Advanced)`;
  if (a.per) return `${money(a.per.price)} per ${a.per.items} items`;
  return a.price;
}

function Extras() {
  const { money } = useMoney();
  const first = addons.items.slice(0, 8);
  const rest = addons.items.slice(8);
  const Row = ({ a }) => (
    <li className="flex items-baseline gap-2 py-[9px] text-sm">
      <span>{a.name}</span>
      <i aria-hidden="true" className="flex-1 -translate-y-1 border-b-2 border-dotted border-[#cfc9b8]" />
      <b className="max-w-[55%] text-right font-display font-semibold">{addonPrice(a, money)}</b>
    </li>
  );
  return (
    <section aria-labelledby="extras-title">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-8 pt-20 md:px-8 lg:grid-cols-12 lg:gap-12 lg:pt-[110px]">
        <div data-reveal="left" className="lg:col-span-4">
          <h2 id="extras-title" className="sec-h">
            <span className="font-light">Extras,</span>
            <br />
            <span className="font-bold">à la carte</span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#4a4a4a]">
            {addons.heading}. Add anything to any box — one-time prices, like a menu.
          </p>
          <Note className="mt-6 inline-block -rotate-3 whitespace-normal text-[26px]">
            today&rsquo;s favourite:
            <br />
            a second language ✓
          </Note>
        </div>
        <div data-reveal="" className="lg:col-span-8">
          <div className="relative -rotate-[.6deg] rounded border border-[#ece6d3] bg-[#fffdf6] px-5 pb-7 pt-9 shadow-[0_30px_50px_-36px_rgba(0,0,0,.45)] md:px-12 md:pb-10 md:pt-12">
            <div className="mb-4 text-center">
              <span className="font-hand text-[34px] leading-none">Extras menu</span>
              <div className="mx-auto mt-2 h-0.5 w-[60px] bg-sun" />
            </div>
            <ul className="grid md:grid-cols-2 md:gap-x-12">
              {first.map((a) => (
                <Row key={a.id} a={a} />
              ))}
            </ul>
            <details className="group">
              <summary className="mt-3 cursor-pointer list-none text-center text-[13px] font-semibold [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">{addons.toggle} ↓</span>
                <span className="hidden group-open:inline">Show fewer ↑</span>
              </summary>
              <ul className="grid md:grid-cols-2 md:gap-x-12">
                {rest.map((a) => (
                  <Row key={a.id} a={a} />
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------ ORDER TRACKING

const TRACK = [
  { icon: 'chat', title: 'Order placed', text: 'Tell me about your business on WhatsApp and I suggest the right box.', pay: [] },
  { icon: 'box', title: 'Content received', text: 'You send your logo, photos and details with the advance.', pay: ['Starter / Standard · 50% advance', 'Advanced · 40% advance'] },
  { icon: 'demo', title: 'Demo ready', text: 'You see a working demo and send one list of changes.', pay: ['', 'Advanced · 40% at demo'] },
  { icon: 'truck', title: 'Delivered · live', text: 'Your site goes live on your domain, with a video guide to manage it.', pay: ['Starter / Standard · 50% before live', 'Advanced · 20% before live'] },
];

function Tracking() {
  return (
    <section aria-labelledby="track-title" className="mt-16 border-y border-rule bg-cream lg:mt-20">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 lg:py-[100px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 lg:mb-14">
          <h2 id="track-title" data-reveal="" className="sec-h">
            <span className="font-light">Track your </span>
            <span className="font-bold">order</span>
          </h2>
          <span data-reveal="" className="rounded-full border border-rule bg-white px-3.5 py-2 font-mono text-xs">
            Delivery: 5–22 working days after content
          </span>
        </div>
        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-4">
          <span aria-hidden="true" className="absolute bottom-5 left-[27px] top-5 border-l-[2.5px] border-dashed border-[#d8d3c6] md:bottom-auto md:left-[12%] md:right-[12%] md:top-[27px] md:border-l-0 md:border-t-[2.5px]" />
          {TRACK.map((t, i) => (
            <li
              key={t.title}
              data-reveal=""
              style={{ '--d': `${i * 160}ms` }}
              className="relative grid grid-cols-[56px_1fr] gap-x-3.5 md:block md:text-center"
            >
              <span
                className={`relative z-[1] row-span-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-coal md:mx-auto md:mb-3.5 ${
                  i < 2 ? 'bg-sun' : 'bg-white'
                }`}
              >
                <Icon name={t.icon} size={24} />
              </span>
              <h3 className="font-display text-base font-bold">{t.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4a4a4a]">{t.text}</p>
              <div className="mt-2 flex flex-wrap gap-1.5 md:justify-center">
                {t.pay[0] ? <span className="rounded-full bg-white px-2.5 py-[5px] text-xs font-semibold">{t.pay[0]}</span> : null}
                {t.pay[1] ? <span className="rounded-full bg-coal px-2.5 py-[5px] text-xs font-semibold text-sun">{t.pay[1]}</span> : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ------------------------------------------- AFTER DELIVERY + FINE PRINT

function AfterCare() {
  const { money } = useMoney();
  return (
    <section aria-labelledby="care-title">
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 pb-8 pt-20 md:px-8 lg:grid-cols-12 lg:gap-12 lg:pt-[110px]">
        <div className="lg:col-span-7">
          <h2 id="care-title" data-reveal="" className="sec-h">
            <span className="font-light">After </span>
            <span className="font-bold">delivery</span>
          </h2>
          <p data-reveal="" className="mb-6 mt-3.5 text-[15px] leading-[1.65] text-[#4a4a4a]">
            Free support comes with every box. After that, {care.note.charAt(0).toLowerCase() + care.note.slice(1)}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {care.plans.map((p, i) => (
              <div
                key={p.name}
                data-reveal=""
                style={{ '--d': `${i * 120}ms` }}
                className={`grid grid-cols-[1fr_96px] overflow-hidden rounded-2xl border-[1.5px] border-coal md:grid-cols-[1fr_110px] ${i ? 'bg-coal text-white' : 'bg-white'}`}
              >
                <div className="p-5">
                  <span className={`font-mono text-[10px] tracking-[.12em] ${i ? 'text-sun' : 'text-[#6a6a6a]'}`}>CARE PLAN · 0{i + 1}</span>
                  <h3 className="mt-1 font-display text-lg font-bold">{p.name}</h3>
                  <p className={`mt-1.5 text-[13px] leading-[1.6] ${i ? 'opacity-80' : 'text-[#4a4a4a]'}`}>{p.body}</p>
                </div>
                <div className={`flex flex-col items-center justify-center gap-1 border-l-2 border-dashed p-2.5 text-center ${i ? 'border-white' : 'border-coal'}`}>
                  <b className={`font-display text-xl ${i ? 'text-sun' : ''}`}>{money(p.price)}</b>
                  <span className="text-[11px] opacity-70">/ {p.period}</span>
                </div>
              </div>
            ))}
          </div>
          <div data-reveal="" className="mt-5 rounded-2xl border border-dashed border-[#d6d2c6] bg-white px-[18px] py-4">
            <h3 className="font-display text-sm font-bold">{terms.notIncludedTitle}</h3>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4a4a4a]">{terms.notIncluded}</p>
          </div>
        </div>

        <div data-reveal="right" className="lg:col-span-4 lg:col-start-9 lg:pt-8">
          <div className="relative bg-white px-6 pb-9 pt-6 font-mono text-xs leading-[1.6] text-[#2a2a2a] shadow-[0_26px_40px_-30px_rgba(0,0,0,.45)] after:absolute after:inset-x-0 after:bottom-[-12px] after:h-3 after:bg-[linear-gradient(-45deg,transparent_8px,#fff_0),linear-gradient(45deg,transparent_8px,#fff_0)] after:bg-[length:16px_12px] after:bg-repeat-x after:content-[''] lg:rotate-[1.5deg]">
            <div className="mb-3 text-center">
              <h2 className="text-[13px] font-bold tracking-[.14em]">THE FINE PRINT</h2>
              <span className="text-[#8a8a8a]">— {terms.heading.toLowerCase()} —</span>
            </div>
            <ul>
              {terms.items.map((t) => (
                <li key={t} className="flex gap-2 border-b border-dashed border-[#e6e2d8] py-[5px]">
                  <span aria-hidden="true">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-3.5 text-center text-[#8a8a8a]">*** thank you ***</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------- RECENTLY DELIVERED + FAQ

function Delivered() {
  const proof = why.proofProjectIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  return (
    <section aria-labelledby="dlv-title">
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-20 md:px-8 lg:pt-[100px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="dlv-title" data-reveal="" className="sec-h">
            <span className="font-light">Recently </span>
            <span className="font-bold">delivered</span>
          </h2>
          <a href="/#work" data-reveal="" className="btn-line !px-4 !py-[11px] !text-[13px]">
            {why.proofLink} ↗
          </a>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {proof.map((p, i) => {
            const img = projectImages(p)[0];
            const [name, ...rest] = p.title.split(' — ');
            return (
              <li key={p.id} data-reveal="" style={{ '--d': `${i * 110}ms` }}>
                <a href={p.liveUrl || '/#work'} {...(p.liveUrl ? EXTERNAL : {})} className="group block">
                  <div className="relative overflow-hidden rounded-[10px] bg-white shadow-[0_16px_30px_-20px_rgba(0,0,0,.4)]">
                    <div aria-hidden="true" className="flex gap-[5px] bg-[#f1f0ec] px-2.5 py-2">
                      <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                      <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
                      <i className="h-2 w-2 rounded-full bg-[#28c840]" />
                    </div>
                    {img ? (
                      <img
                        src={imgSrc(img.src)}
                        srcSet={imgSrcSet(img.src)}
                        sizes="(min-width: 1200px) 370px, (min-width: 768px) 31vw, 90vw"
                        alt={`${name} website by Hardik Ajmeriya`}
                        width={1536}
                        height={960}
                        loading="lazy"
                        decoding="async"
                        className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : null}
                    <span className="absolute bottom-3 right-3 -rotate-12 rounded-md border-[2.5px] border-[#0E8345] bg-white/85 px-2.5 py-1 font-display text-xs font-bold tracking-[.1em] text-[#0E8345]">
                      DELIVERED
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between gap-3">
                    <b className="font-display text-[15px]">{name}</b>
                    <span className="text-right text-xs text-[#5a5a5a]">{rest.join(' — ')}</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        <ul data-reveal="" className="mt-8 flex flex-wrap gap-2">
          {why.points.map((pt) => (
            <li key={pt.title} className="rounded-full border border-rule bg-cream px-3.5 py-2 text-[13px]">
              <b className="font-display">{pt.title}</b> · <span className="text-[#4a4a4a]">{pt.body}</span>
            </li>
          ))}
        </ul>

        <h2 id="faq" data-reveal="" className="mb-5 mt-16 scroll-mt-28 font-display text-[26px] lg:mt-20">
          <span className="font-bold">Quick</span> <span className="font-light">answers</span>
        </h2>
        <ul className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {packageFaqs.items.map((f, i) => (
            <li key={f.q} data-reveal="" style={{ '--d': `${(i % 3) * 90}ms` }} className="rounded-[18px] border border-rule bg-white p-5">
              <span aria-hidden="true" className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-sun font-display text-[13px] font-bold">
                ?
              </span>
              <h3 className="mb-2 font-display text-[15px] font-semibold">{f.q}</h3>
              <p className="text-[13px] leading-[1.6] text-[#4a4a4a]">{f.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ----------------------------------------------- SHIPPING LABEL CTA

function Cta() {
  return (
    <section aria-labelledby="cta-title">
      <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 lg:py-[100px]">
        <div data-reveal="scale" className="grid items-center gap-10 rounded-[30px_30px_30px_70px] bg-sun px-6 py-10 md:px-12 lg:grid-cols-12 lg:rounded-[36px_36px_36px_140px] lg:py-16 lg:pl-[100px] lg:pr-[72px]">
          <div className="lg:col-span-5">
            <h2 id="cta-title" className="font-display text-[clamp(1.9rem,5vw,2.6rem)] leading-[1.1]">
              <span className="font-light">Ready to order</span>
              <br />
              <span className="font-bold">your box?</span>
            </h2>
            <p className="mb-6 mt-3.5 text-base leading-[1.6]">{finalCta.subline}</p>
            <div className="flex max-w-[360px] flex-col gap-2.5">
              <a href={WHATSAPP.general} {...EXTERNAL} className="flex items-center gap-2.5 rounded-[14px] bg-coal px-[18px] py-4 font-display text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
                <WhatsAppIcon className="h-5 w-5" color="#22c55e" /> {finalCta.whatsapp}
              </a>
              <a href={PDF_URL} target="_blank" rel="noopener" className="rounded-[14px] bg-white px-[18px] py-[15px] font-display text-sm font-medium transition-transform hover:-translate-y-0.5">
                {finalCta.pdf} <span className="sr-only">of website packages and prices</span>
              </a>
              <a href="/estimate" className="mt-1 text-sm font-semibold underline underline-offset-[3px]">
                or get an instant estimate →
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:col-span-6 lg:col-start-7" aria-hidden="true">
            <div className="w-full max-w-[380px] -rotate-[2.5deg] rounded-lg border-[1.5px] border-coal bg-white text-[13px] shadow-[0_26px_40px_-24px_rgba(0,0,0,.45)]">
              <div className="flex items-center justify-between border-b-[1.5px] border-coal px-4 py-3">
                <b className="font-mono text-xs tracking-[.12em]">SHIP TO</b>
                <span className="rounded bg-coal px-2 py-[3px] text-[11px] font-bold text-sun">PRIORITY</span>
              </div>
              <div className="border-b-[1.5px] border-coal px-4 py-3">
                <span className="text-[11px] text-[#6a6a6a]">TO</span>
                <b className="block font-display text-lg">Your business</b>
                <span className="text-[#4a4a4a]">Anywhere in the world</span>
              </div>
              <div className="border-b-[1.5px] border-coal px-4 py-3">
                <span className="text-[11px] text-[#6a6a6a]">FROM</span>
                <b className="block font-display text-sm">Hardik Ajmeriya</b>
                <span className="text-[#4a4a4a]">Full-stack developer</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <Barcode className="h-9 w-[130px]" />
                <Note className="-rotate-6 text-[20px]">handle with care!</Note>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------- STICKY BAR

/** Phones only. App.jsx adds a matching spacer after the footer. */
function StickyBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-[18px] bg-white p-1.5 pb-[max(6px,env(safe-area-inset-bottom))] shadow-[0_10px_30px_-10px_rgba(0,0,0,.35)] md:hidden">
      <a href="#packages" className="flex flex-1 items-center justify-center rounded-xl bg-sun p-3 font-display text-[13px] font-semibold">
        See packages
      </a>
      <a href={WHATSAPP.general} {...EXTERNAL} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7A3F] p-3 font-display text-[13px] font-semibold text-white">
        <WhatsAppIcon /> {stickyBar.label.replace('Chat on ', '')}
      </a>
    </div>
  );
}

export default function PackagesPage() {
  return (
    <>
      <Hero />
      <Inside />
      <PackingList />
      <Modules />
      <Extras />
      <Tracking />
      <AfterCare />
      <Delivered />
      <Cta />
      <StickyBar />
    </>
  );
}
