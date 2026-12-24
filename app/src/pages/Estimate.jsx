import { useEffect, useMemo, useRef, useState } from 'react';
import { useRevealGroup } from '../hooks/useReveal';
import { formatINR, WHATSAPP } from '../data/packagesData';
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

/**
 * /estimate — the website cost estimator.
 *
 * Four steps (business type → describe it → confirm features → size and
 * timing), then a result priced from packagesData.js by src/lib/quote.js.
 * Sending it saves the answers to the admin panel (POST /api/estimate, which
 * recalculates the price on the server) and opens WhatsApp with the brief.
 *
 * Phase 1: no AI. Step 2's suggestions are plain phrase matching, and the
 * visitor confirms every tick in step 3, so a wrong guess costs nothing.
 *
 * The first step is server-rendered so the page has real content for
 * search engines; everything after it only exists in the browser.
 */

const WA_NUMBER = '919574255382';
const STEP_TITLES = ['What kind of business is it?', 'Tell me about it', 'What should the website do?', 'A few details'];

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function suggestFromText(text) {
  const hits = new Set();
  KEYWORD_RULES.forEach((r) => {
    if (r.re.test(text)) r.add.forEach((id) => hits.add(id));
  });
  return hits;
}

/** Counts the total up from zero once, so the number lands rather than appears. */
function useCountUp(target, run) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!run || prefersReduced()) {
      setValue(target);
      return undefined;
    }
    let frame;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 900);
      setValue(Math.round((target * (1 - Math.pow(1 - p, 4))) / 500) * 500);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run]);
  return value;
}

function Check() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 6.3 4.7 9 10 3.4" />
    </svg>
  );
}

function Choice({ pressed, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-xl border px-4 py-3 text-left text-[14.5px] transition-colors duration-200 ${
        pressed ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink'
      } ${className}`}
    >
      {children}
    </button>
  );
}

/* A ring of sparkles around the result card. Pure CSS animation; skipped
   when the visitor prefers reduced motion. */
function Sparkles({ burst }) {
  const sparks = useMemo(() => {
    if (!burst) return [];
    const colours = ['#3d2ef5', '#0b0b0d', '#3d2ef5', '#00d4a0'];
    return Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      const r = 150 + (i % 3) * 40;
      return {
        key: `${burst}-${i}`,
        style: {
          '--dx': `${Math.round(Math.cos(a) * r)}px`,
          '--dy': `${Math.round(Math.sin(a) * r * 0.6)}px`,
          '--r': `${(i % 2 ? 1 : -1) * (40 + i * 7)}deg`,
          animationDelay: `${(i % 6) * 40}ms`,
          width: `${8 + (i % 4) * 3}px`,
          height: `${8 + (i % 4) * 3}px`,
          background: colours[i % 4],
        },
      };
    });
  }, [burst]);
  if (!burst || prefersReduced()) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-24 z-20">
      {sparks.map((s) => (
        <i key={s.key} className="absolute left-0 top-0 block animate-sparkle rotate-45 rounded-[2px]" style={s.style} />
      ))}
    </div>
  );
}

function Tool() {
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
  const [burst, setBurst] = useState(0);
  const headingRef = useRef(null);
  const toolRef = useRef(null);

  const q = useMemo(() => (step === 5 ? estimate([...picked], opts) : null), [step, picked, opts]);
  const shown = useCountUp(q ? q.total : 0, step === 5);

  const go = (n) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  // Move focus to the new question, and keep the tool in view on phones.
  // Not on first load: focusing a heading the visitor never asked for would
  // steal the page's initial focus.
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
    const fresh = new Set([...fromText].filter((id) => !base.has(id)));
    setSuggested(fresh);
    setPicked(new Set([...base, ...fromText]));
    go(3);
  };

  const toResult = () => {
    go(5);
    setBurst((b) => b + 1);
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
    // In-app browsers (Instagram) may return null; we fall back below.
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
      // Saving failed or timed out. WhatsApp still carries the full brief,
      // so the lead is never lost because the database was unreachable.
    }

    const message = briefText(q, { name: contact.name.trim(), business: business.trim(), businessType: typeName, description: text.trim(), ref });
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    if (win && !win.closed) win.location.href = url;
    else window.location.href = url;
    setSend({ state: 'sent', ref });
  };

  const paneClass = 'animate-stepIn';
  const paneStyle = { '--from': `${dir * 18}px` };

  return (
    <div ref={toolRef} className="relative scroll-mt-24 rounded-3xl border border-line bg-white/60 p-5 md:p-10">
      {/* progress */}
      <div className="mb-8 flex items-center gap-4">
        <span className="font-mono text-[12px] tracking-[0.1em] text-accent" aria-live="polite">
          {step <= 4 ? `0${step} / 04` : 'YOUR ESTIMATE'}
        </span>
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent transition-[width] duration-500 ease-smooth" style={{ width: `${Math.min(step, 4) * 25}%` }} />
        </div>
      </div>

      {step === 1 && (
        <div key="s1" className={paneClass} style={paneStyle}>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(1.5rem,3vw,2.3rem)] font-semibold tracking-[-0.03em] outline-none">
            {STEP_TITLES[0]}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BUSINESS_TYPES.map((t) => (
              <Choice key={t.id} pressed={type === t.id} onClick={() => setType(t.id)} className="!px-5 !py-4">
                <span className="block font-semibold">{t.name}</span>
                <span className={`mt-1 block text-[13.5px] ${type === t.id ? 'text-paper/75' : 'text-muted'}`}>{t.desc}</span>
              </Choice>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <button type="button" className="btn disabled:cursor-not-allowed disabled:opacity-40" disabled={!type} onClick={() => go(2)}>
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className={paneClass} style={paneStyle}>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(1.5rem,3vw,2.3rem)] font-semibold tracking-[-0.03em] outline-none">
            {STEP_TITLES[1]}
          </h2>
          <p className="mt-2 text-[15px] text-muted">In your own words. I&rsquo;ll suggest features from it on the next step. Optional, but it helps.</p>

          <label htmlFor="est-business" className="mt-6 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            Business name (optional)
          </label>
          <input
            id="est-business"
            value={business}
            onChange={(e) => setBusiness(e.target.value.slice(0, 120))}
            className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] outline-none focus:border-ink"
            placeholder="e.g. Shree Clay Art"
          />

          <label htmlFor="est-text" className="mt-5 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
            What should the website help you do?
          </label>
          <textarea
            id="est-text"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 1500))}
            className="mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] leading-[1.6] outline-none focus:border-ink"
            placeholder="e.g. Customers see my products, choose a size, see the price and order on WhatsApp."
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="self-center font-mono text-[11px] uppercase tracking-[0.1em] text-muted">Examples:</span>
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setText(ex)}
                className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                {ex.split('.')[0]}
              </button>
            ))}
          </div>
          <div className="mt-8 flex justify-between gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => go(1)}>
              <span aria-hidden="true">←</span> Back
            </button>
            <button type="button" className="btn" onClick={toStep3}>
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div key="s3" className={paneClass} style={paneStyle}>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(1.5rem,3vw,2.3rem)] font-semibold tracking-[-0.03em] outline-none">
            {STEP_TITLES[2]}
          </h2>
          <p className="mt-2 text-[15px] text-muted">
            I&rsquo;ve ticked what usually fits. Untick anything you don&rsquo;t need, add what&rsquo;s missing.
            {suggested.size ? (
              <>
                {' '}
                <span className="font-medium text-accent">Blue dots</span> come from your description.
              </>
            ) : null}
          </p>

          {FEATURE_GROUPS.map((g) => (
            <fieldset key={g} className="mt-7">
              <legend className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{g}</legend>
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
                        className={`inline-flex animate-cellIn items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] transition-colors ${
                          on ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink'
                        }`}
                      >
                        <span className={`grid h-4 w-4 place-items-center rounded-full border ${on ? 'border-paper bg-paper text-ink' : 'border-line'}`}>
                          {on ? <Check /> : null}
                        </span>
                        {f.label}
                        {suggested.has(id) ? <span aria-label="suggested from your description" className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
                      </button>
                    );
                  })}
              </div>
            </fieldset>
          ))}

          <p className="mt-7 rounded-xl bg-paperAlt px-4 py-3 text-[13.5px] text-muted">
            <span className="font-medium text-ink">Always included:</span> {ALWAYS_INCLUDED.join(' · ')}
          </p>

          <div className="mt-8 flex justify-between gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => go(2)}>
              <span aria-hidden="true">←</span> Back
            </button>
            <button type="button" className="btn" onClick={() => go(4)}>
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div key="s4" className={paneClass} style={paneStyle}>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(1.5rem,3vw,2.3rem)] font-semibold tracking-[-0.03em] outline-none">
            {STEP_TITLES[3]}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2">
            {Object.entries(OPTIONS).map(([key, o]) => (
              <div key={key} role="group" aria-label={o.label}>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{o.label}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {o.choices.map((c) => (
                    <Choice key={c.id} pressed={opts[key] === c.id} onClick={() => setOpts((prev) => ({ ...prev, [key]: c.id }))} className="!rounded-full !px-4 !py-2 !text-[14px]">
                      {c.label}
                    </Choice>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-between gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => go(3)}>
              <span aria-hidden="true">←</span> Back
            </button>
            <button type="button" className="btn" onClick={toResult}>
              See my estimate <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {step === 5 && q && (
        <div key="s5" className={paneClass} style={paneStyle}>
          <Sparkles burst={burst} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            <div>
              {/* The caveat goes ABOVE the figure: a line under a big number
                  is read second, if at all. */}
              <span className="inline-block rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Estimate, not a quote
              </span>
              <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-display text-[1.2rem] font-semibold tracking-[-0.02em] outline-none">
                Suggested: {q.package.name} package
              </h2>
              <div className="mt-2 font-display text-[clamp(2.8rem,7vw,4.6rem)] font-extrabold leading-none tracking-[-0.04em]" aria-live="polite">
                {formatINR(shown)}
                {q.onRequest.length ? <span className="ml-2 align-middle font-sans text-[15px] font-normal tracking-normal text-muted">+ on request</span> : null}
              </div>
              <p className="mt-3 text-[15px] text-muted">
                Delivery in about {q.package.delivery} · Payment: {q.payment}
              </p>

              <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-paper">
                {q.lines.map((l) => (
                  <li key={l.label} className="flex items-baseline justify-between gap-4 px-4 py-3 text-[14.5px]">
                    <span>{l.label}</span>
                    <span className="shrink-0 font-mono text-[13.5px]">{l.amount ? formatINR(l.amount) : l.note || '—'}</span>
                  </li>
                ))}
                {q.onRequest.map((x) => (
                  <li key={x} className="flex items-baseline justify-between gap-4 px-4 py-3 text-[14.5px]">
                    <span>{x}</span>
                    <span className="shrink-0 font-mono text-[12.5px] text-muted">on request</span>
                  </li>
                ))}
              </ul>

              {q.upgrade ? (
                <p className="mt-4 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-[14px]">
                  <span className="font-semibold">Worth a look:</span> {q.upgrade.name} is only {q.upgrade.diffText} more ({formatINR(q.upgrade.total)}) and includes more.{' '}
                  {q.upgrade.bestFor}
                </p>
              ) : null}
              {q.discuss.map((d) => (
                <p key={d} className="mt-3 text-[13.5px] text-muted">
                  {d}
                </p>
              ))}
              <p className="mt-4 text-[13px] leading-[1.6] text-muted">
                Based on my fixed package and add-on prices. The final price comes in a written quote after a short chat, and can move either way.
                Domain and hosting are paid separately in your name.
              </p>
            </div>

            <div className="rounded-2xl bg-ink p-6 text-paper md:p-8">
              {send.state === 'sent' ? (
                <div className="animate-popIn">
                  <div className="font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.03em]">Thank you! WhatsApp should be open.</div>
                  <p className="mt-3 text-[15px] leading-[1.6] text-paper/75">
                    Tap send in WhatsApp and your estimate{send.ref ? ` (ref ${send.ref})` : ''} reaches me. I usually reply the same day.
                  </p>
                  <a href={WHATSAPP.general} target="_blank" rel="noopener noreferrer" className="btn mt-6 !bg-accent hover:!bg-paper hover:!text-ink">
                    WhatsApp didn&rsquo;t open? Tap here
                  </a>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.03em]">Send this to me</div>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-paper/75">
                    I&rsquo;ll check it and reply on WhatsApp with questions or a written quote.
                  </p>
                  <label htmlFor="est-name" className="mt-6 block font-mono text-[11px] uppercase tracking-[0.1em] text-paper/60">
                    Your name
                  </label>
                  <input
                    id="est-name"
                    autoComplete="name"
                    value={contact.name}
                    onChange={(e) => setContact((c) => ({ ...c, name: e.target.value.slice(0, 80) }))}
                    className="mt-2 w-full rounded-xl border border-paper/20 bg-paper/5 px-4 py-3 text-[15px] text-paper outline-none placeholder:text-paper/40 focus:border-paper"
                    placeholder="Your name"
                  />
                  <label htmlFor="est-phone" className="mt-4 block font-mono text-[11px] uppercase tracking-[0.1em] text-paper/60">
                    WhatsApp number
                  </label>
                  <input
                    id="est-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={contact.phone}
                    onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value.slice(0, 20) }))}
                    className="mt-2 w-full rounded-xl border border-paper/20 bg-paper/5 px-4 py-3 text-[15px] text-paper outline-none placeholder:text-paper/40 focus:border-paper"
                    placeholder="98765 43210"
                  />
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
                    className="btn mt-6 w-full justify-center !bg-accent hover:!bg-paper hover:!text-ink disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {send.state === 'sending' ? 'Opening WhatsApp…' : 'Send on WhatsApp'}
                  </button>
                  <p className="mt-3 text-[12.5px] leading-[1.5] text-paper/55">
                    Your answers are saved so I can reply properly. No spam, no newsletters.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
            <button type="button" className="btn btn-ghost" onClick={() => go(4)}>
              <span aria-hidden="true">←</span> Change answers
            </button>
            <button type="button" className="btn btn-ghost" onClick={restart}>
              Start again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EstimatePage() {
  const ref = useRevealGroup();
  return (
    <>
      <header id="top" className="pt-32 md:pt-40">
        <div className="shell">
          <div className="hero-fade mb-6 font-mono text-[12px] uppercase tracking-[0.1em] text-muted">Website cost calculator</div>
          <h1 className="display max-w-[16ch] text-[clamp(2.4rem,7vw,6rem)]">What will your website cost?</h1>
          <p className="hero-fade mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted" style={{ '--d': '150ms' }}>
            Answer 4 quick questions and see an estimate in rupees. It&rsquo;s based on my fixed{' '}
            <a href="/packages" className="text-ink underline underline-offset-4 hover:text-accent">
              website packages
            </a>
            , so the number means something.
          </p>
        </div>
      </header>

      <section aria-label="Cost estimator" className="pb-10 pt-10 md:pt-14">
        <div className="shell">
          <Tool />
        </div>
      </section>

      <section aria-labelledby="est-faq" ref={ref} className="[contain-intrinsic-size:auto_700px] [content-visibility:auto]">
        <div className="shell pb-28 pt-16">
          <div className="sec-num rv">HOW IT WORKS</div>
          <h2 id="est-faq" className="sec-title rv max-w-[16ch]">
            Website cost questions
          </h2>
          <dl className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {ESTIMATE_FAQ.map((f) => (
              <div key={f.q} className="rv border-t border-line pt-6">
                <dt className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="rv mt-12 flex flex-wrap gap-4">
            <a href="/packages" className="btn">
              See all packages <span aria-hidden="true">→</span>
            </a>
            <a href={WHATSAPP.general} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
