import { KINDS, SERVICES } from '../../data/home';
import { Icon } from './Bits';

/** "Systems built for businesses like yours" — the strip under the hero. */
export function Kinds() {
  return (
    <section aria-label="Businesses I build for" className="border-y border-rule bg-white">
      <div className="mx-auto max-w-[1200px] md:px-8">
        <div className="grid grid-cols-3 lg:grid-cols-[200px_repeat(6,minmax(0,1fr))]">
          <p className="hidden py-[22px] text-[13px] leading-[1.4] text-[#5a5a5a] lg:block">
            Systems built for
            <br />
            <b className="text-coal">businesses like yours</b>
          </p>
          {KINDS.map((k, i) => (
            <div
              key={k.label}
              data-reveal=""
              style={{ '--d': `${i * 70}ms` }}
              className={`flex flex-col items-center justify-center gap-1.5 px-2 py-4 text-center font-display text-[13px] font-medium sm:flex-row sm:gap-2.5 sm:text-sm lg:border-l lg:border-t-0 lg:border-rule lg:px-2 lg:py-[22px] ${
                i % 3 ? 'border-l border-rule' : ''
              } ${i >= 3 ? 'border-t border-rule' : ''}`}
            >
              <Icon file={`icon-${k.icon}.svg`} />
              {k.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- The mini interfaces at the top of each service card (decorative) ---- */

const box = 'h-[124px] overflow-hidden rounded-[14px] border p-3 font-display text-[10px] text-coal';

function Preview({ kind, tone }) {
  const skin =
    tone === 'light' ? 'border-rule bg-[#f7f6f2]' : 'border-black/[.08] bg-white/55';

  if (kind === 'web')
    return (
      <div aria-hidden="true" className={`${box} ${skin}`}>
        <div className="flex items-center justify-between">
          <span className="flex gap-1">
            <i className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex rounded-full border border-[#e8e6df] bg-white p-0.5">
            <span className="rounded-full px-[7px] py-0.5">EN</span>
            <span className="rounded-full bg-coal px-[7px] py-0.5 text-white">ગુજ</span>
          </span>
        </div>
        <p className="mb-1.5 mt-2.5 text-[15px] font-bold leading-[1.1]">તમારી દુકાન, ઓનલાઇન</p>
        <div className="flex gap-1.5">
          <i className="h-[7px] w-3/5 rounded bg-[#e8e6df]" />
          <i className="h-[7px] w-1/4 rounded bg-[#e8e6df]" />
        </div>
        <span className="mt-2 inline-block rounded-md bg-sun px-[9px] py-[3px] font-semibold">Visit shop →</span>
      </div>
    );

  if (kind === 'store')
    return (
      <div aria-hidden="true" className={`${box} ${skin}`}>
        {[
          ['Clay pot · 2 L', 'Qty 2', '#f3d9b1', true],
          ['Matka · 5 L', 'Qty 1', '#d8e4d0', false],
        ].map(([name, qty, c, done]) => (
          <div key={name} className="mb-1 flex items-center gap-2 rounded-lg bg-white px-[7px] py-1">
            <i className="h-5 w-5 rounded-md" style={{ background: c }} />
            <span className="flex-1">
              <b className="block">{name}</b>
              <span className="text-[#6a6a6a]">{qty}</span>
            </span>
            {done ? (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-coal text-white">✓</span>
            ) : null}
          </div>
        ))}
        <span className="mt-1.5 block rounded-md bg-[#128C4A] p-1 text-center font-semibold text-white">Order on WhatsApp</span>
      </div>
    );

  if (kind === 'quote')
    return (
      <div aria-hidden="true" className={`${box} ${skin}`}>
        <div className="mb-2 flex gap-1.5">
          {[
            ['Width', '180 cm'],
            ['Height', '210 cm'],
          ].map(([l, v]) => (
            <span key={l} className="flex-1 rounded-[7px] bg-white px-[7px] py-1">
              <span className="block text-[#6a6a6a]">{l}</span>
              <b className="text-xs">{v}</b>
            </span>
          ))}
        </div>
        <div className="relative mx-0.5 mb-2.5 h-[5px] rounded-[3px] bg-black/[.12]">
          <i className="absolute inset-y-0 left-0 w-[62%] rounded-[3px] bg-coal" />
          <i className="absolute -top-1 left-[62%] -ml-1.5 h-[13px] w-[13px] rounded-full border-2 border-coal bg-white" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-coal px-[9px] py-1 font-semibold text-white">
          Price ready ✓ <span className="font-normal opacity-70">line by line</span>
        </span>
      </div>
    );

  if (kind === 'book')
    return (
      <div aria-hidden="true" className={`${box} ${skin}`}>
        <div className="mb-1.5 flex justify-between">
          <b>Tue, 6 Jan</b>
          <span className="text-[#6a6a6a]">‹ ›</span>
        </div>
        <div className="grid grid-cols-4 gap-[5px]">
          {['10:00', '-10:30', '*11:30', '12:00', '4:30', '-5:00', '5:30', '6:00'].map((t) => (
            <span
              key={t}
              className={`rounded-md py-[5px] text-center ${
                t[0] === '*' ? 'bg-sun font-bold' : t[0] === '-' ? 'bg-white text-[#7a7a7a] line-through' : 'bg-white'
              }`}
            >
              {t.replace(/^[*-]/, '')}
            </span>
          ))}
        </div>
        <span className="mt-1.5 inline-block font-semibold text-[#0E8345]">✓ Reminder sent on WhatsApp</span>
      </div>
    );

  if (kind === 'admin')
    return (
      <div aria-hidden="true" className={`${box} ${skin}`}>
        <div className="mb-2 flex h-11 items-end gap-2.5">
          {[
            ['40%', '#e8e6df'],
            ['65%', '#e8e6df'],
            ['50%', '#e8e6df'],
            ['85%', '#FFC21A'],
            ['70%', '#e8e6df'],
            ['100%', '#141414'],
          ].map(([h, c], i) => (
            <i key={i} className="flex-1 rounded-[3px]" style={{ height: h, background: c }} />
          ))}
        </div>
        <div className="flex items-center gap-1.5 rounded-[7px] bg-white px-[7px] py-[5px]">
          <i className="h-[7px] w-[7px] rounded-full bg-[#22c55e]" />
          <b className="flex-1">New order #1042</b>
          <span className="rounded bg-cream2 px-1.5 py-px">Packed</span>
        </div>
      </div>
    );

  return (
    <div
      aria-hidden="true"
      className="h-[124px] overflow-hidden rounded-[14px] border border-[#3a3a40] bg-[#1b1b1e] p-3 font-mono text-[10px] leading-[1.7] text-[#c9c9ce]"
    >
      <div>
        <span className="text-sun">$</span> git push production
      </div>
      <div>
        <span className="text-[#22c55e]">✓</span> build · tests passed
      </div>
      <div>
        <span className="text-[#22c55e]">✓</span> deployed in 42s · backup done
      </div>
      <div className="mt-1 flex items-center gap-[3px]">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} className="h-2.5 w-1.5 rounded-sm bg-[#22c55e]" />
        ))}
        <span className="ml-1.5">uptime</span>
      </div>
    </div>
  );
}

const TONES = {
  light: 'bg-white text-coal',
  sun: 'bg-sun text-coal md:rounded-tr-[80px]',
  dark: 'bg-[#2b2b2e] text-white',
};

/** "What I build for you" */
export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-20 md:px-8 lg:pb-[90px] lg:pt-[110px]">
      <svg
        aria-hidden="true"
        viewBox="0 0 160 90"
        data-reveal="draw"
        style={{ '--d': '300ms' }}
        className="absolute left-[480px] top-[160px] hidden h-[90px] w-40 lg:block"
        fill="none"
        stroke="#141414"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M4 10 C 50 4, 110 10, 128 60" />
        <path d="M116 52 L129 64 L137 48" />
      </svg>
      <div className="mb-10 grid items-end gap-5 lg:mb-12 lg:grid-cols-12 lg:gap-8">
        <h2 data-reveal="" className="sec-h lg:col-span-6">
          <span className="font-light">What I </span>
          <span className="font-bold">build</span>
          <span className="font-light"> for you</span>
        </h2>
        <p data-reveal="" style={{ '--d': '120ms' }} className="text-[15px] leading-[1.65] text-[#4a4a4a] lg:col-span-5 lg:col-start-8">
          Pick one, or combine them. Every piece is built for how your business already runs — and connected,
          so an order on the site shows up in your admin and on your phone.
        </p>
        <svg aria-hidden="true" data-reveal="draw" style={{ '--d': '300ms' }} viewBox="0 0 90 60" className="-mt-2 ml-auto mr-6 h-[52px] w-[78px] overflow-visible lg:hidden" fill="none" stroke="#141414" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8 C 40 4, 70 14, 74 48" /><path d="M64 40 L74 51 L82 39" /></svg>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            data-reveal=""
            style={{ '--d': `${(i % 3) * 110}ms` }}
            className={`lift flex min-h-[280px] flex-col gap-3 rounded-[22px] border border-rule p-6 lg:p-7 ${TONES[s.tone]}`}
          >
            <Preview kind={s.preview} tone={s.tone} />
            <h3 className="mt-1.5 font-display text-[19px] font-semibold">{s.title}</h3>
            <p className={`text-sm leading-[1.6] ${s.tone === 'dark' ? 'text-[#c9c9ce]' : 'text-[#4a4a4a]'}`}>{s.text}</p>
            <span className={`mt-auto text-xs ${s.tone === 'dark' ? 'text-[#c9c9ce]' : 'text-[#4a4a4a]'}`}>{s.example}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
