import { packages } from '../../data/packagesData';
import { useMoney, CurrencySwitch } from '../Currency';
import { Tape, Note } from './Bits';

const SKINS = [
  {
    card: 'border-rule bg-white text-coal',
    tag: 'bg-cream2',
    line: 'border-rule',
    tick: 'text-coal',
    btn: 'bg-cream2 text-coal hover:bg-[#ebe9e3]',
    label: 'Get online',
  },
  {
    card: 'border-sun bg-sun text-coal md:rounded-bl-[90px] shadow-[0_30px_50px_-30px_rgba(0,0,0,.45)]',
    tag: 'bg-white',
    line: 'border-black/15',
    tick: 'text-coal',
    btn: 'bg-coal text-white hover:bg-black',
    label: 'Most flexible',
  },
  {
    card: 'border-[#1b1b1e] bg-[#1b1b1e] text-[#f1f1f1]',
    tag: 'bg-sun text-coal',
    line: 'border-[#333338]',
    tick: 'text-sun',
    btn: 'bg-sun text-coal hover:brightness-95',
    label: 'Custom system',
  },
];

/** "Clear prices" — the three packages, read from packagesData.js. */
export default function Prices() {
  const { money, currency } = useMoney();
  return (
    <section id="prices" className="mx-auto max-w-[1200px] px-5 pb-16 pt-24 md:px-8 lg:pb-[90px] lg:pt-[100px]">
      <div data-reveal="" className="mb-12 text-center">
        <h2 className="sec-h">
          <span className="font-light">Clear </span>
          <span className="font-bold">prices</span>
        </h2>
        <p className="mt-3 text-[15px] text-[#4a4a4a]">
          Fixed before we start. No monthly platform fee.{' '}
          <a href="/estimate" className="font-semibold underline underline-offset-2">
            Get an instant estimate ↗
          </a>
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <CurrencySwitch />
          {currency !== 'INR' ? <span className="text-xs text-[#6a6a6a]">Approximate, converted from INR</span> : null}
        </div>
      </div>

      <div className="relative grid items-stretch gap-5 md:grid-cols-3">
        <Note data-reveal="fade" className="absolute -top-10 left-[47%] z-[2] hidden -rotate-[5deg] text-[24px] md:block">room to grow ↓</Note>

        {/* Sticky note with white tape */}
        <div data-reveal="fade" style={{ '--d': '350ms' }} className="absolute -top-[150px] left-[-64px] z-[4] hidden w-[190px] -rotate-6 rounded-[2px_2px_14px_2px] bg-[#fff3a6] px-[18px] pb-5 pt-[26px] shadow-[0_18px_26px_-16px_rgba(0,0,0,.4),inset_0_-18px_24px_-20px_rgba(0,0,0,.12)] xl:block">
          <Tape id="tape-prices" className="left-1/2 top-[-14px] h-[30px] w-[104px] -translate-x-1/2 -rotate-[5deg]" />
          <p className="font-hand text-[24px] leading-[1.1] text-[#2a2a2a]">
            No monthly fee.
            <br />
            You own the code, domain &amp; data. ✓
          </p>
        </div>

        {packages.map((p, i) => {
          const s = SKINS[i] || SKINS[0];
          return (
            <div key={p.id} data-reveal="" style={{ '--d': `${i * 120}ms` }} className={`flex flex-col gap-1.5 rounded-3xl border p-7 lg:p-8 ${s.card}`}>
              <span className="flex items-center justify-between">
                <span className="font-display text-base font-semibold">{p.name}</span>
                <span className={`rounded-full px-2.5 py-[5px] text-[11px] font-semibold text-coal ${s.tag}`}>{s.label}</span>
              </span>
              <span className="mt-2.5 font-display text-[40px] font-bold tracking-[-0.02em] lg:text-[44px]">
                {money(p.price)}
              </span>
              <span className="text-[13px] opacity-75">{p.delivery.replace('-', '–')}</span>
              <ul className={`mb-6 mt-[18px] flex flex-col gap-2.5 border-t pt-[18px] ${s.line}`}>
                {p.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm leading-[1.45]">
                    <span aria-hidden="true" className={`font-bold ${s.tick}`}>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={p.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto rounded-xl p-3.5 text-center font-display text-sm font-semibold transition ${s.btn}`}
              >
                {p.cta}
              </a>
            </div>
          );
        })}
      </div>

      <p data-reveal="" className="mt-8 text-center text-sm text-[#4a4a4a]">
        Want every detail and the full comparison?{' '}
        <a href="/packages" className="font-semibold underline underline-offset-2">
          See all packages →
        </a>
      </p>
    </section>
  );
}
