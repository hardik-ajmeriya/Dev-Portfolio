import { FEATURED, MORE_WORK, TECH_ICONS } from '../../data/home';
import { projects } from '../../data/projects';
import { imgSrc, imgSrcSet } from '../../lib/images';
import { Laptop, Phone, CursorTag, Note, Icon } from './Bits';

const STAGES = {
  sun: 'bg-sun',
  dark: 'bg-[#2b2b2e]',
  sand: 'bg-[#ece6da]',
};

const LAPTOP_SIZES = '(min-width: 1200px) 464px, (min-width: 1024px) 40vw, 70vw';

function Featured({ p }) {
  return (
    <article
      data-reveal=""
      className={`grid overflow-hidden rounded-[26px] border border-rule bg-white lg:grid-cols-12 ${
        p.stage === 'dark' ? 'lg:rounded-[30px]' : 'lg:rounded-[30px_110px_30px_30px]'
      }`}
    >
      <div className={`relative aspect-[663/420] lg:col-span-7 lg:aspect-auto lg:min-h-[420px] ${STAGES[p.stage]}`}>
        <div data-reveal="scale" style={{ '--d': '200ms' }} className="absolute left-[7%] top-[13%] w-[70%]">
          <Laptop src={p.desktop} alt={`${p.name} on a laptop`} sizes={LAPTOP_SIZES} />
        </div>
        {p.cursor ? <CursorTag label="Hardik" className="left-[52%] top-[48%]" /> : null}
        {p.pin ? (
          <div data-reveal="scale" style={{ '--d': '650ms' }} className="absolute left-[34%] top-[6%] z-[6] hidden items-start gap-2 md:flex">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-[50%_50%_50%_4px] border-2 border-white bg-[#0E8345] font-display text-xs font-semibold text-white shadow-[0_6px_14px_-6px_rgba(0,0,0,.45)]"
            >
              C
            </span>
            <div className="w-[210px] rounded-[4px_14px_14px_14px] bg-white px-3 py-2.5 text-xs leading-[1.45] shadow-[0_16px_30px_-14px_rgba(0,0,0,.4)]">
              <b className="font-display">Client</b> <span className="text-[#6a6a6a]">· 2d</span>
              <p className="mt-[3px] text-[#2a2a2a]">Can customers see the price broken down line by line?</p>
              <p className="mt-2 border-t border-rule pt-2 text-[#2a2a2a]">
                <b className="font-display">Hardik</b> Done ✓ fabric, stitching, lining, track, fitting.
              </p>
            </div>
          </div>
        ) : null}
        {p.phone ? (
          <div data-reveal="" style={{ '--d': '420ms' }} className="absolute right-[6%] top-[18%] w-[22%]">
            <Phone src={p.phone} alt={`${p.name} on a phone`} />
          </div>
        ) : null}
      </div>

      <div data-reveal="right" style={{ '--d': '250ms' }} className="flex flex-col gap-4 p-6 sm:p-10 lg:col-span-5 lg:border-l lg:border-rule">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[.08em] text-[#6a6a6a]">{p.kind}</span>
          <span className="font-display text-[13px] text-[#6a6a6a]">{p.no}</span>
        </div>
        <h3 className="font-display text-[26px] leading-[1.15] sm:text-[30px]">
          <span className="font-bold">{p.name}</span>
          <br />
          <span className="font-light">{p.tag}</span>
        </h3>
        <p className="text-sm leading-[1.65] text-[#4a4a4a]">{p.text}</p>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            ['Problem', p.problem],
            ['Built', p.built],
          ].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-cream px-3.5 py-3">
              <span className="block text-[11px] text-[#6a6a6a]">{l}</span>
              <span className="text-[13px]">{v}</span>
            </div>
          ))}
        </div>
        <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
          {p.stack.map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-[7px] rounded-[10px] border border-[#e8e6df] bg-white py-1.5 pl-[7px] pr-[11px] text-xs font-medium shadow-[0_4px_10px_-8px_rgba(0,0,0,.3)]"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-cream2">
                <Icon file={`tech-${TECH_ICONS[t]}.svg`} size={14} />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2.5">
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-dark">
            Open live site ↗<span className="sr-only"> ({p.name}, opens in a new tab)</span>
          </a>
          <a href="#contact" className="btn-line !py-[11px] !text-[13px]">
            Build me one like this
          </a>
        </div>
      </div>
    </article>
  );
}

/** "Things I've shipped" */
export default function Projects() {
  const total = projects.length;
  return (
    <section id="work" className="mx-auto max-w-[1200px] px-5 pb-10 pt-20 md:px-8 lg:pt-[110px]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
        <div className="relative">
          <h2 data-reveal="" className="sec-h">
            <span className="font-light">Things I&rsquo;ve </span>
            <span className="font-bold">shipped</span>
          </h2>
          <div aria-hidden="true" className="mt-3 flex items-start gap-1 lg:hidden">
            <Note className="-rotate-2 text-[21px]">all live — click &amp; try them</Note>
            <svg aria-hidden="true" data-reveal="draw" style={{ '--d': '400ms' }} viewBox="0 0 50 56" className="mt-3 h-[44px] w-[40px] overflow-visible" fill="none" stroke="#141414" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4 C 30 8, 40 24, 34 50" /><path d="M25 42 L34 52 L42 41" /></svg>
          </div>
          <div aria-hidden="true" data-reveal="fade" style={{ '--d': '300ms' }} className="hidden lg:block">
            <Note className="absolute left-[530px] top-1 -rotate-[4deg] text-[24px]">all live — click &amp; try them</Note>
            <svg
              data-reveal="draw"
              style={{ '--d': '500ms' }}
              viewBox="0 0 120 70"
              className="absolute left-[530px] top-9 h-[70px] w-[120px]"
              fill="none"
              stroke="#141414"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M60 4 C 40 30, 20 40, 8 62" />
              <path d="M4 48 L8 63 L22 56" />
            </svg>
          </div>
        </div>
        <span data-reveal="" style={{ '--d': '150ms' }} className="rounded-[10px] border border-[#e0ded7] px-4 py-[11px] text-[13px] font-semibold">
          {total} projects built
        </span>
      </div>

      <div className="flex flex-col gap-7">
        {FEATURED.map((p) => (
          <Featured key={p.name} p={p} />
        ))}
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {MORE_WORK.map((m, i) => (
          <a
            key={m.name}
            data-reveal=""
            style={{ '--d': `${i * 110}ms` }}
            href={m.live}
            target="_blank"
            rel="noopener noreferrer"
            className="lift block rounded-[22px] border border-rule bg-cream px-[22px] pb-[18px] pt-[22px]"
          >
            <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_16px_30px_-20px_rgba(0,0,0,.4)]">
              <div aria-hidden="true" className="flex gap-[5px] bg-[#f1f0ec] px-2.5 py-2">
                <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
                <i className="h-2 w-2 rounded-full bg-[#28c840]" />
              </div>
              <img
                src={imgSrc(m.src)}
                srcSet={imgSrcSet(m.src)}
                sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw"
                alt={`${m.name} website`}
                width={1536}
                height={960}
                loading="lazy"
                decoding="async"
                className="block aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span>
                <b className="block font-display text-[15px]">{m.name}</b>
                <span className="text-xs text-[#5a5a5a]">{m.kind}</span>
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-[#e8e6df] bg-white text-sm"
              >
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
