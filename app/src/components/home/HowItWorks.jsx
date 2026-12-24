import { useEffect, useState } from 'react';
import { STEPS } from '../../data/home';
import { Note } from './Bits';

/**
 * "One system, not just a website". The four steps advance on their own every
 * four seconds until the visitor picks one; with reduced motion they never
 * advance. The first render (server and browser) always shows step 3, so
 * hydration matches.
 */
export default function HowItWorks() {
  const [step, setStep] = useState(2);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (locked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 4000);
    return () => clearInterval(t);
  }, [locked]);

  const active = STEPS[step];

  return (
    <section id="system" className="border-y border-rule bg-cream">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:py-[100px]">
        <div data-reveal="left" className="relative order-2 rounded-[28px] border border-rule bg-white px-11 py-6 shadow-[0_30px_60px_-44px_rgba(0,0,0,.35)] sm:px-[70px] sm:py-9 lg:order-1 lg:col-span-5">
          <Note className="absolute -top-[38px] left-6 hidden -rotate-[4deg] text-[24px] sm:block">tap a step ↓</Note>
          <ol className="flex flex-col gap-3 sm:gap-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative">
                <button
                  type="button"
                  aria-pressed={i === step}
                  onClick={() => {
                    setStep(i);
                    setLocked(true);
                  }}
                  className={`step flex w-full items-center gap-3.5 rounded-xl px-[18px] py-[15px] text-left ${
                    i === step ? 'bg-sun shadow-[0_14px_26px_-14px_rgba(0,0,0,.45)]' : 'bg-cream2'
                  }`}
                >
                  <span className="inline-flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[10px] bg-white font-display text-xs font-semibold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <b className="block font-display text-sm font-semibold text-coal">{s.title}</b>
                    <span className="text-xs text-[#5a5a5a]">{s.sub}</span>
                  </span>
                </button>
                {i < 3 ? (
                  <svg
                    aria-hidden="true"
                    data-reveal="draw"
                    style={{ '--d': `${350 + i * 250}ms` }}
                    viewBox="0 0 40 60"
                    className={`absolute top-[26px] block h-[50px] w-8 overflow-visible sm:h-[60px] sm:w-10 ${
                      i % 2 === 0 ? '-right-[30px] sm:-right-[34px]' : '-left-[30px] -scale-x-100 sm:-left-[34px]'
                    }`}
                    fill="none"
                    stroke="#141414"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  >
                    <circle cx="6" cy="2" r="3" fill="#fff" />
                    <path d="M6 2 C 34 2, 34 2, 34 30 C 34 52, 22 56, 8 56" />
                    <path d="M15 50 L7 56 L15 62" />
                  </svg>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal="right" style={{ '--d': '120ms' }} className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <p className="mb-3.5 text-xs font-medium uppercase tracking-[.08em] text-[#6a6a6a]">
            How it works · step {step + 1} of 4
          </p>
          <h2 className="font-display text-[clamp(2rem,6vw,2.625rem)] leading-[1.12] tracking-[-0.015em]">
            <span className="font-bold">One system,</span>
            <br />
            <span className="font-light">not just a website</span>
          </h2>
          <p key={step} aria-live="polite" className="pop mt-5 max-w-[480px] text-base leading-[1.65] text-[#3a3a3a]">
            <b className="text-coal">{active.title}.</b> {active.long}
          </p>
          <div className="mt-7 grid max-w-[480px] grid-cols-2 gap-3">
            {[
              ['Seconds', 'from enquiry to price'],
              ['One place', 'for orders, leads and stock'],
            ].map(([b, t]) => (
              <div key={b} className="rounded-[14px] border border-rule bg-white px-4 py-3.5">
                <b className="block font-display text-[20px]">{b}</b>
                <span className="text-xs text-[#5a5a5a]">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
