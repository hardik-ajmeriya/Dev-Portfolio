import { useEffect, useMemo, useRef, useState } from 'react';
import { WHATSAPP } from '../data/packagesData';
import {
  BUSINESS_TYPES,
  FEATURES,
  FEATURE_GROUPS,
  ALWAYS_INCLUDED,
  KEYWORD_RULES,
  EXAMPLES,
  OPTIONS,
  DEFAULT_OPTIONS,
  ESTIMATE_FAQ,
} from '../data/estimateData';
import { estimate, briefText } from '../lib/quote';
import { useMoney, CurrencySwitch } from '../components/Currency';

/**
 * /estimate — the website cost calculator, in the "cash register" design.
 *
 * Its own idea, separate from the homepage and the parcel-themed packages
 * page: a calculator that prints a receipt. The visitor fills in a build
 * sheet on the left (business → describe it → features → details) and a
 * receipt on the right prints line by line as they go, with a live running
 * total from step 3. On phones the receipt becomes a bar at the bottom.
 *
 * The pricing is unchanged: src/lib/quote.js prices everything from
 * packagesData.js and the server recalculates it on POST /api/estimate. The
 * WhatsApp brief stays in rupees (that is what is billed); the screen shows
 * the visitor's chosen currency.
 *
 * Step 1 is server-rendered, so the page has real content for search
 * engines; everything after it only exists in the browser.
 */

const WA_NUMBER = '919574255382';
const STEPS = [
  { n: '01', short: 'Business', title: 'What kind of business is it?' },
  { n: '02', short: 'Describe', title: 'Tell me about it' },
  { n: '03', short: 'Features', title: 'What should the website do?' },
  { n: '04', short: 'Details', title: 'A few details' },
];
const K = '#141414';
const Y = '#FFC21A';

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function suggestFromText(text) {
  const hits = new Set();
  KEYWORD_RULES.forEach((r) => {
    if (r.re.test(text)) r.add.forEach((id) => hits.add(id));
  });
  return hits;
}

/** Rolls the number to its new value instead of jumping. */
function useCountUp(target) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (prefersReduced()) {
      setValue(target);
      from.current = target;
      return undefined;
    }
    let frame;
    const start = from.current;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 700);
      const v = start + (target - start) * (1 - Math.pow(1 - p, 4));
      setValue(Math.round(v / 100) * 100);
      if (p < 1) frame = requestAnimationFrame(tick);
      else from.current = target;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

/* ------------------------------------------------------------ icons */

const BIZ_ICON = {
  food: <><path d="M4 20h16M5 20v-7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v7" /><path d="M5 15.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0" /><path d="M12 12V8" /><path d="M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5z" /></>,
  'made-to-order': <><path d="M3 21h18M5 21V5h14v16" /><path d="M5 9h14M9 5v16" strokeDasharray="2 2" /><path d="M14 13h3" /></>,
  retail: <><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  bookings: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4" /></>,
  loyalty: <><path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z" /><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" /><path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4" /></>,
  manufacturer: <><path d="M3 21V10l6 4V10l6 4V6h6v15z" /><path d="M7 18h2M12 18h2M17 18h2" /></>,
  service: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" /></>,
  other: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
};
function BizIcon({ id }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {BIZ_ICON[id] || BIZ_ICON.other}
    </svg>
  );
}

function Check({ className = 'h-3 w-3' }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 6.3 4.7 9 10 3.4" />
    </svg>
  );
}

function Note({ children, className = '' }) {
  return <span className={`whitespace-nowrap font-hand text-[24px] leading-none text-coal ${className}`}>{children}</span>;
}

/* The hero illustration: a desk calculator printing a receipt. */
function Calculator({ total }) {
  return (
    <svg viewBox="0 0 320 340" className="h-auto w-full max-w-[340px] overflow-visible" aria-hidden="true" fill="none" stroke={K} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* receipt tape coming out of the top */}
      <g className="tape-roll">
        <path d="M104 150 V30 C 104 18, 112 10, 124 10 H 216 V150" fill="#fff" />
        <path d="M104 30 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6 l7 -6 l7 6" strokeWidth="1.4" fill="#fff" transform="translate(0 -20)" />
        <path d="M118 34 H170 M118 48 H200 M118 62 H186 M118 76 H160" strokeWidth="1.6" />
        <path d="M118 96 H202" strokeDasharray="3 4" strokeWidth="1.4" />
        <text x="118" y="122" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={K} stroke="none">TOTAL</text>
        <text x="202" y="122" textAnchor="end" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="15" fill={K} stroke="none">{total}</text>
      </g>
      {/* calculator body */}
      <path d="M40 150 H280 L300 320 H20 Z" fill="#fff" />
      <rect x="86" y="142" width="148" height="14" rx="4" fill={K} />
      <rect x="62" y="172" width="196" height="40" rx="8" fill="#f5f4f0" />
      <text x="244" y="200" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="18" fill={K} stroke="none">{total}</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}${c}`}
            x={58 + c * 52 - r * 2}
            y={226 + r * 30}
            width="42"
            height="22"
            rx="6"
            fill={c === 3 && r === 2 ? Y : c === 3 ? '#f5f4f0' : '#fff'}
            strokeWidth="1.6"
          />
        ))
      )}
      <path d="M268 40 l0 12 M262 46 l12 0 M286 84 l0 8 M282 88 l8 0" strokeWidth="1.6" />
    </svg>
  );
}

/* ------------------------------------------------------------ the tool */

function Choice({ pressed, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-xl border px-4 py-2.5 text-left text-sm transition-colors duration-200 ${
        pressed ? 'border-coal bg-coal text-white' : 'border-[#e4e1d8] bg-white hover:border-coal'
      } ${className}`}
    >
      {children}
    </button>
  );
}

function NavButtons({ onBack, onNext, nextLabel = 'Next', nextDisabled = false }) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      {onBack ? (
        <button type="button" onClick={onBack} className="btn-line !px-5 !py-3">
          <span aria-hidden="true">←</span>&nbsp;Back
        </button>
      ) : (
        <span />
      )}
      <button type="button" onClick={onNext} disabled={nextDisabled} className="btn-sun disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none">
        {nextLabel} <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

/** The printed receipt. `final` once the visitor reaches the result. */
function Receipt({ typeName, business, picked, q, total, final, money, step }) {
  const featureLabels = [...picked].map((id) => FEATURES[id]?.label).filter(Boolean);
  return (
    <div className="relative">
      <div className="relative bg-white px-5 pb-8 pt-6 font-mono text-[12px] leading-[1.6] text-[#2a2a2a] shadow-[0_26px_40px_-30px_rgba(0,0,0,.45)] after:absolute after:inset-x-0 after:bottom-[-12px] after:h-3 after:bg-[linear-gradient(-45deg,transparent_8px,#fff_0),linear-gradient(45deg,transparent_8px,#fff_0)] after:bg-[length:16px_12px] after:bg-repeat-x after:content-['']">
        <div className="text-center">
          <b className="text-[13px] tracking-[.14em]">YOUR WEBSITE</b>
          <br />
          <span className="text-[#8a8a8a]">— {final ? 'estimate' : 'building…'} —</span>
        </div>
        <ul className="mt-4 space-y-1.5" aria-live="polite">
          <li className="flex justify-between gap-3">
            <span className="text-[#8a8a8a]">Business</span>
            <span className="text-right">{typeName || '…'}</span>
          </li>
          {business ? (
            <li className="flex justify-between gap-3">
              <span className="text-[#8a8a8a]">Name</span>
              <span className="truncate text-right">{business}</span>
            </li>
          ) : null}
          <li className="flex justify-between gap-3">
            <span className="text-[#8a8a8a]">Features</span>
            <span>{step >= 3 ? featureLabels.length : '…'}</span>
          </li>
        </ul>

        {q ? (
          <>
            <div className="my-3 border-t border-dashed border-[#d6d2c6]" />
            <ul className="space-y-1.5">
              {q.lines.map((l) => (
                <li key={l.label} className="receipt-line flex items-baseline justify-between gap-3">
                  <span>{l.label}</span>
                  <span className="shrink-0">{l.amount ? money(l.amount) : l.note || '—'}</span>
                </li>
              ))}
              {q.onRequest.map((x) => (
                <li key={x} className="receipt-line flex items-baseline justify-between gap-3 text-[#6a6a6a]">
                  <span>{x}</span>
                  <span className="shrink-0">on request</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-3 border-t border-dashed border-[#d6d2c6] pt-3 text-center text-[#8a8a8a]">The price prints here from step 3.</p>
        )}

        <div className="my-3 border-t-[1.5px] border-coal" />
        <div className="flex items-baseline justify-between">
          <b className="tracking-[.12em]">TOTAL</b>
          <b className="font-display text-[22px] tracking-[-0.02em] text-coal">
            {q ? money(total) : '—'}
            {q && q.onRequest.length ? <span className="ml-1 text-[11px] font-normal">+</span> : null}
          </b>
        </div>
        {q ? <p className="mt-1 text-right text-[11px] text-[#8a8a8a]">{q.package.name} package · {q.package.delivery.replace(/-/g, '–')}</p> : null}
        <div className="mt-4 text-center text-[#8a8a8a]">*** estimate, not a quote ***</div>
      </div>
      {final ? (
        <span className="absolute -right-3 -top-4 rotate-12 rounded-md border-[2.5px] border-[#0E8345] bg-white/85 px-2.5 py-1 font-display text-xs font-bold tracking-[.1em] text-[#0E8345]">
          CALCULATED
        </span>
      ) : null}
    </div>
  );
}

function Tool() {
  const { money, currency } = useMoney();
  const [step, setStep] = useState(1); // 1-4 questions, 5 result
  const [dir, setDir] = useState(1);
  const [type, setType] = useState(null);
  const [text, setText] = useState('');
  const [business, setBusiness] = useState('');
  const [picked, setPicked] = useState(() => new Set());
  const [suggested, setSuggested] = useState(() => new Set());
  const [opts, setOpts] = useState(DEFAULT_OPTIONS);
  const [contact, setContact] = useState({ name: '', phone: '', botcheck: '' });
  const [send, setSend] = useState({ state: 'idle', ref: '' });
  const [sheetOpen, setSheetOpen] = useState(false);
  const headingRef = useRef(null);
  const toolRef = useRef(null);

  // Live estimate from step 3 on, so the receipt prints as they tick.
  const q = useMemo(() => (step >= 3 ? estimate([...picked], opts) : null), [step, picked, opts]);
  const total = useCountUp(q ? q.total : 0);

  const go = (n) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!headingRef.current) return;
    headingRef.current.focus({ preventScroll: true });
    const top = toolRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) toolRef.current.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
  }, [step]);

  const toStep3 = () => {
    const base = new Set(BUSINESS_TYPES.find((t) => t.id === type)?.base || []);
    const fromText = suggestFromText(text);
    setSuggested(new Set([...fromText].filter((id) => !base.has(id))));
    setPicked(new Set([...base, ...fromText]));
    go(3);
  };

  const toggle = (id) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const restart = () => {
    setType(null);
    setText('');
    setBusiness('');
    setPicked(new Set());
    setSuggested(new Set());
    setOpts(DEFAULT_OPTIONS);
    setSend({ state: 'idle', ref: '' });
    go(1);
  };

  const phoneDigits = contact.phone.replace(/\D/g, '');
  const canSend = contact.name.trim().length >= 2 && phoneDigits.length >= 10 && phoneDigits.length <= 13;
  const typeName = BUSINESS_TYPES.find((t) => t.id === type)?.name || '';

  const submit = async (e) => {
    e.preventDefault();
    if (!canSend || send.state === 'sending') return;
    // Opened synchronously so the browser treats it as a click, not a popup.
    const win = window.open('', '_blank');
    setSend({ state: 'sending', ref: '' });
    let ref = '';
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          name: contact.name,
          phone: contact.phone,
          business,
          businessType: type,
          description: text,
          features: [...picked],
          options: opts,
          botcheck: contact.botcheck,
        }),
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ref) ref = data.ref;
    } catch {
      // Saving failed or timed out. WhatsApp still carries the full brief.
    }
    const message = briefText(q, { name: contact.name.trim(), business: business.trim(), businessType: typeName, description: text.trim(), ref });
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    if (win && !win.closed) win.location.href = url;
    else window.location.href = url;
    setSend({ state: 'sent', ref });
  };

  const pane = { className: 'animate-stepIn', style: { '--from': `${dir * 18}px` } };
  const heading = (i) => (
    <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(1.5rem,3.5vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.02em] outline-none">
      {STEPS[i].title}
    </h2>
  );

  return (
    <div ref={toolRef} className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* ---------------- build sheet ---------------- */}
      <div className="rounded-[28px] border border-rule bg-white p-5 shadow-[0_30px_60px_-50px_rgba(0,0,0,.35)] md:p-9 lg:col-span-8">
        {/* stepper */}
        <ol className="mb-8 grid grid-cols-4 gap-1.5" aria-label="Progress">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const state = step > n ? 'done' : step === n ? 'now' : 'next';
            return (
              <li key={s.n}>
                <button
                  type="button"
                  disabled={n >= step}
                  onClick={() => (n < step ? go(n) : null)}
                  aria-current={state === 'now' ? 'step' : undefined}
                  className="group block w-full text-left disabled:cursor-default"
                >
                  <span className={`block h-1.5 rounded-full transition-colors duration-500 ${state === 'next' ? 'bg-cream2' : 'bg-sun'}`} />
                  <span className={`mt-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[.08em] ${state === 'next' ? 'text-[#9a968c]' : 'text-coal'}`}>
                    {state === 'done' ? <Check className="h-3 w-3 text-[#0E8345]" /> : <span>{s.n}</span>}
                    <span className="hidden sm:inline">{s.short}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <div key="s1" {...pane}>
            {heading(0)}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {BUSINESS_TYPES.map((t) => {
                const on = type === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setType(t.id)}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors ${
                      on ? 'border-coal bg-coal text-white' : 'border-[#e4e1d8] bg-white hover:border-coal'
                    }`}
                  >
                    <span className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl ${on ? 'bg-sun text-coal' : 'bg-cream2 text-coal'}`}>
                      <BizIcon id={t.id} />
                    </span>
                    <span>
                      <b className="block font-display text-[15px] font-semibold">{t.name}</b>
                      <span className={`mt-0.5 block text-[13px] ${on ? 'text-white/75' : 'text-[#5a5a5a]'}`}>{t.desc}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <NavButtons onNext={() => go(2)} nextDisabled={!type} />
          </div>
        )}

        {step === 2 && (
          <div key="s2" {...pane}>
            {heading(1)}
            <p className="mt-2 text-[15px] text-[#4a4a4a]">In your own words. I&rsquo;ll suggest features from it on the next step. Optional, but it helps.</p>
            <label htmlFor="est-business" className="mt-6 block font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">
              Business name (optional)
            </label>
            <input
              id="est-business"
              value={business}
              onChange={(e) => setBusiness(e.target.value.slice(0, 120))}
              className="mt-2 w-full rounded-xl border border-[#e4e1d8] bg-white px-4 py-3 text-[15px] outline-none focus:border-coal"
              placeholder="e.g. Shree Clay Art"
            />
            <label htmlFor="est-text" className="mt-5 block font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">
              What should the website help you do?
            </label>
            {/* a lined notepad */}
            <div className="relative mt-2 overflow-hidden rounded-xl border border-[#e8e1c8] bg-[#fffdf3]">
              <span aria-hidden="true" className="absolute inset-y-0 left-9 border-l border-[#f2b8b8]" />
              <textarea
                id="est-text"
                rows={6}
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, 1500))}
                className="relative block w-full resize-y bg-[linear-gradient(transparent_27px,#ece5cc_28px)] bg-[length:100%_28px] bg-local py-[2px] pl-12 pr-4 text-[15px] leading-[28px] outline-none"
                placeholder="e.g. Customers see my products, choose a size, see the price and order on WhatsApp."
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="self-center font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">Try:</span>
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setText(ex)}
                  className="rounded-full border border-[#e4e1d8] bg-white px-3 py-1.5 text-[13px] text-[#4a4a4a] transition-colors hover:border-coal hover:text-coal"
                >
                  {ex.split('.')[0]}
                </button>
              ))}
            </div>
            <NavButtons onBack={() => go(1)} onNext={toStep3} />
          </div>
        )}

        {step === 3 && (
          <div key="s3" {...pane}>
            {heading(2)}
            <p className="mt-2 text-[15px] text-[#4a4a4a]">
              I&rsquo;ve ticked what usually fits. Untick anything you don&rsquo;t need — the receipt updates as you go.
              {suggested.size ? (
                <>
                  {' '}
                  <span className="rounded bg-[#fff8dc] px-1.5 font-medium">Yellow dots</span> come from your description.
                </>
              ) : null}
            </p>
            {FEATURE_GROUPS.map((g) => (
              <fieldset key={g} className="mt-7">
                <legend className="font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">{g}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(FEATURES)
                    .filter(([, f]) => f.group === g)
                    .map(([id, f], i) => {
                      const on = picked.has(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(id)}
                          style={{ animationDelay: `${i * 35}ms` }}
                          className={`inline-flex animate-cellIn items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors ${
                            on ? 'border-coal bg-coal text-white' : 'border-[#e4e1d8] bg-white hover:border-coal'
                          }`}
                        >
                          <span className={`grid h-4 w-4 place-items-center rounded-full border ${on ? 'border-sun bg-sun text-coal' : 'border-[#cfcbc0]'}`}>
                            {on ? <Check /> : null}
                          </span>
                          {f.label}
                          {suggested.has(id) ? <span aria-label="suggested from your description" className="h-2 w-2 rounded-full bg-sun ring-2 ring-white" /> : null}
                        </button>
                      );
                    })}
                </div>
              </fieldset>
            ))}
            <p className="mt-7 rounded-xl bg-cream px-4 py-3 text-[13px] text-[#4a4a4a]">
              <b className="font-display text-coal">Always included:</b> {ALWAYS_INCLUDED.join(' · ')}
            </p>
            <NavButtons onBack={() => go(2)} onNext={() => go(4)} />
          </div>
        )}

        {step === 4 && (
          <div key="s4" {...pane}>
            {heading(3)}
            <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
              {Object.entries(OPTIONS).map(([key, o]) => (
                <div key={key} role="group" aria-label={o.label}>
                  <div className="font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">{o.label}</div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {o.choices.map((c) => (
                      <Choice key={c.id} pressed={opts[key] === c.id} onClick={() => setOpts((prev) => ({ ...prev, [key]: c.id }))} className="!rounded-full !px-4 !py-2">
                        {c.label}
                      </Choice>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <NavButtons onBack={() => go(3)} onNext={() => go(5)} nextLabel="Print my estimate" />
          </div>
        )}

        {step === 5 && q && (
          <div key="s5" {...pane}>
            <span className="inline-block rounded-full bg-[#fff8dc] px-3 py-1 font-mono text-[11px] uppercase tracking-[.12em]">Estimate, not a quote</span>
            <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-display text-xl font-semibold outline-none">
              Suggested: {q.package.name} package
            </h2>
            <div className="mt-1 font-display text-[clamp(2.8rem,8vw,4.4rem)] font-bold leading-none tracking-[-0.03em]" aria-live="polite">
              {money(total)}
              {q.onRequest.length ? <span className="ml-2 align-middle font-sans text-[15px] font-normal tracking-normal text-[#5a5a5a]">+ on request</span> : null}
            </div>
            <p className="mt-3 text-[15px] text-[#4a4a4a]">
              Delivery in about {q.package.delivery.replace(/-/g, '–')} · Payment: {q.payment}
            </p>
            {currency !== 'INR' ? <p className="mt-1 text-xs text-[#6a6a6a]">Approximate, converted from INR. The written quote confirms the final price.</p> : null}

            {q.upgrade ? (
              <p className="mt-5 rounded-xl border border-[#f5d76b] bg-[#fff8dc] px-4 py-3 text-sm">
                <b className="font-display">Worth a look:</b> {q.upgrade.name} is only {money(q.upgrade.diff)} more ({money(q.upgrade.total)}) and includes more. {q.upgrade.bestFor}
              </p>
            ) : null}
            {q.discuss.map((d) => (
              <p key={d} className="mt-3 text-[13px] text-[#5a5a5a]">
                {d}
              </p>
            ))}

            {/* tear-off coupon: send it */}
            <div className="relative mt-8 rounded-2xl border-2 border-dashed border-coal bg-cream p-5 md:p-7">
              <span aria-hidden="true" className="absolute -top-3 left-6 bg-white px-2 font-mono text-[11px] tracking-[.12em]">
                ✂ TEAR OFF &amp; SEND
              </span>
              {send.state === 'sent' ? (
                <div className="animate-popIn">
                  <div className="font-display text-2xl font-bold leading-tight">Thank you! WhatsApp should be open.</div>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#4a4a4a]">
                    Tap send in WhatsApp and your estimate{send.ref ? ` (ref ${send.ref})` : ''} reaches me. I usually reply the same day.
                  </p>
                  <a href={WHATSAPP.general} target="_blank" rel="noopener noreferrer" className="btn-dark mt-5">
                    WhatsApp didn&rsquo;t open? Tap here
                  </a>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
                  <div className="md:col-span-3">
                    <div className="font-display text-xl font-bold">Send this to me</div>
                    <p className="mt-1 text-sm text-[#4a4a4a]">I&rsquo;ll check it and reply on WhatsApp with questions or a written quote.</p>
                  </div>
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">Your name</span>
                    <input
                      id="est-name"
                      autoComplete="name"
                      value={contact.name}
                      onChange={(e) => setContact((c) => ({ ...c, name: e.target.value.slice(0, 80) }))}
                      className="mt-1.5 w-full rounded-xl border border-[#e4e1d8] bg-white px-4 py-3 text-[15px] outline-none focus:border-coal"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[11px] uppercase tracking-[.08em] text-[#6a6a6a]">WhatsApp number</span>
                    <input
                      id="est-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={contact.phone}
                      onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value.slice(0, 20) }))}
                      className="mt-1.5 w-full rounded-xl border border-[#e4e1d8] bg-white px-4 py-3 text-[15px] outline-none focus:border-coal"
                      placeholder="+1 555 123 4567"
                    />
                  </label>
                  {/* Honeypot: hidden from people, filled in by bots. */}
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={contact.botcheck}
                    onChange={(e) => setContact((c) => ({ ...c, botcheck: e.target.value }))}
                    className="absolute -left-[9999px] h-px w-px opacity-0"
                    name="company_website"
                  />
                  <button
                    type="submit"
                    disabled={!canSend || send.state === 'sending'}
                    className="btn-sun justify-center disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                  >
                    {send.state === 'sending' ? 'Opening WhatsApp…' : 'Send on WhatsApp'}
                  </button>
                  <p className="text-xs text-[#6a6a6a] md:col-span-3">Your answers are saved so I can reply properly. No spam, no newsletters.</p>
                </form>
              )}
            </div>

            <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-rule pt-6">
              <button type="button" className="btn-line !px-5 !py-3" onClick={() => go(4)}>
                <span aria-hidden="true">←</span>&nbsp;Change answers
              </button>
              <button type="button" className="btn-line !px-5 !py-3" onClick={restart}>
                Start again
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ---------------- receipt (desktop) ---------------- */}
      <aside aria-label="Your estimate so far" className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
        <div className="mb-4 flex items-center justify-between">
          <Note className="-rotate-3 text-[22px]">your receipt ↓</Note>
          <CurrencySwitch />
        </div>
        <div className="rotate-[1deg]">
          <Receipt typeName={typeName} business={business} picked={picked} q={q} total={total} final={step === 5} money={money} step={step} />
        </div>
      </aside>

      {/* ---------------- receipt (phones): bottom bar + sheet ---------------- */}
      {step >= 3 && step < 5 && q ? (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          {sheetOpen ? (
            <div className="mb-2 max-h-[60vh] overflow-y-auto rounded-2xl bg-cream p-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,.35)]">
              <div className="mb-2 flex justify-end">
                <CurrencySwitch />
              </div>
              <Receipt typeName={typeName} business={business} picked={picked} q={q} total={total} final={false} money={money} step={step} />
            </div>
          ) : null}
          <button
            type="button"
            aria-expanded={sheetOpen}
            onClick={() => setSheetOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-2xl bg-coal px-4 py-3.5 text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[.12em] text-sun">{sheetOpen ? 'Hide receipt' : 'Your receipt'}</span>
            <b className="font-display text-lg">{money(total)}</b>
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------ page */

export default function EstimatePage() {
  const { money } = useMoney();
  return (
    <>
      <header id="top" className="border-b border-rule bg-cream pt-[73px]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-12 pt-10 md:px-8 lg:grid-cols-12 lg:pb-14 lg:pt-14">
          <div className="text-center lg:col-span-7 lg:text-left">
            <h1 className="font-display">
              <span className="h-fade inline-flex items-center gap-2 font-sans text-xs font-normal uppercase tracking-[.08em] text-[#5a5a5a] [--hd:0s]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#22c55e]" />
                Website cost calculator · about 2 minutes
              </span>
              <span className="mt-4 block text-[clamp(2.4rem,6.5vw,4rem)] leading-[1.05] tracking-[-0.025em]">
                <span className="block overflow-hidden pb-[.08em]">
                  <span className="h-line block font-light [--hd:0s]">What will </span>
                </span>
                <span className="block overflow-hidden pb-[.1em]">
                  <span className="h-line block [--hd:0s] [--i:1]">
                    <span className="font-light">your </span>
                    <span className="bg-[linear-gradient(transparent_64%,#FFC21A_64%)] font-bold">website cost?</span>
                  </span>
                </span>
              </span>
            </h1>
            <p className="h-fade mx-auto mt-5 max-w-[520px] text-base leading-[1.65] text-[#4a4a4a] [--d:250ms] [--hd:0s] lg:mx-0">
              Answer 4 quick questions and watch the receipt print. It&rsquo;s based on my fixed{' '}
              <a href="/packages" className="font-semibold underline underline-offset-2">
                website packages
              </a>
              , so the number means something.
            </p>
            <ol className="h-fade mt-6 flex flex-wrap justify-center gap-2 [--d:400ms] [--hd:0s] lg:justify-start">
              {['Pick your business', 'Tick what it should do', 'See the price'].map((s, i) => (
                <li key={s} className="inline-flex items-center gap-2 rounded-full border border-rule bg-white py-1.5 pl-1.5 pr-3.5 text-[13px]">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sun font-display text-[11px] font-bold">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="h-pop relative mx-auto w-full max-w-[220px] [--d:300ms] [--hd:0s] sm:max-w-[300px] lg:col-span-5 lg:max-w-[340px]">
            <Calculator total={money(25000)} />
            <Note className="absolute -left-4 top-6 hidden -rotate-6 lg:block">just maths,</Note>
            <Note className="absolute -left-2 top-14 hidden -rotate-6 lg:block">no surprises ✓</Note>
          </div>
        </div>
      </header>

      <section aria-label="Cost estimator">
        <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-10 md:px-8 lg:pt-14">
          <Tool />
        </div>
      </section>

      <section aria-labelledby="est-math" className="border-t border-rule bg-cream">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 lg:py-[100px]">
          <h2 id="est-math" data-reveal="" className="sec-h">
            <span className="font-light">How the </span>
            <span className="font-bold">maths works</span>
          </h2>
          <ol className="relative mt-10 grid gap-5 md:grid-cols-3">
            {[
              ['Each feature has a price tag', 'Every feature you tick needs a certain package, a business module or an add-on.'],
              ['All 3 packages are priced', 'The calculator prices your list on Starter, Standard and Advanced, with add-ons where needed.'],
              ['The cheapest one wins', 'You see the lowest total that covers everything — and a heads-up if a bigger package costs only a little more.'],
            ].map(([t, d], i) => (
              <li key={t} data-reveal="" style={{ '--d': `${i * 140}ms` }} className="relative rounded-[22px] border border-rule bg-white p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sun font-display text-sm font-bold">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-[#4a4a4a]">{d}</p>
                {i < 2 ? (
                  <svg data-reveal="draw" style={{ '--d': `${300 + i * 200}ms` }} aria-hidden="true" viewBox="0 0 60 40" className="absolute -right-[42px] top-10 z-[1] hidden h-9 w-[54px] overflow-visible md:block" fill="none" stroke={K} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 30 C 18 6, 38 6, 52 22" />
                    <path d="M42 22 L53 23 L51 12" />
                  </svg>
                ) : null}
              </li>
            ))}
          </ol>

          <h2 id="est-faq" data-reveal="" className="mt-16 font-display text-[26px]">
            <span className="font-bold">Website cost</span> <span className="font-light">questions</span>
          </h2>
          <dl className="mt-6 grid gap-3.5 md:grid-cols-2">
            {ESTIMATE_FAQ.map((f, i) => (
              <div key={f.q} data-reveal="" style={{ '--d': `${(i % 2) * 100}ms` }} className="rounded-[18px] border border-rule bg-white p-5">
                <dt className="font-display text-[15px] font-semibold">{f.q}</dt>
                <dd className="mt-1.5 text-sm leading-[1.65] text-[#4a4a4a]">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal="" className="mt-10 flex flex-wrap gap-3">
            <a href="/packages" className="btn-dark">
              See all packages →
            </a>
            <a href={WHATSAPP.general} target="_blank" rel="noopener noreferrer" className="btn-line">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
