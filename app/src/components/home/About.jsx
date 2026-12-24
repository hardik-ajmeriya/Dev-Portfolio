import { ABOUT_FACTS } from '../../data/home';
import { imgSrc } from '../../lib/images';
import { Tape } from './Bits';

/* Desk doodles, drawn small and scattered like a WhatsApp chat background. */
const SHAPES = {
  laptop: (
    <>
      <rect x="10" y="7" width="28" height="20" rx="2" />
      <rect x="13" y="10" width="22" height="14" rx="1" />
      <path d="M19 15 l-3 2.5 l3 2.5 M29 15 l3 2.5 l-3 2.5 M25.5 13.5 l-3 8" />
      <path d="M8 28 H40 L45 35 Q45.5 37 43.5 37 H4.5 Q2.5 37 3 35 Z" />
      <path d="M20 32.5 H28" />
    </>
  ),
  cup: (
    <>
      <path d="M10 18 H32 V30 A8 8 0 0 1 24 38 H18 A8 8 0 0 1 10 30 Z" />
      <path d="M32 21 H35 A4 4 0 0 1 35 29 H32" />
      <path d="M16 13 C 14 10 18 9 16 6 M22 13 C 20 10 24 9 22 6 M28 13 C 26 10 30 9 28 6" />
    </>
  ),
  headphones: (
    <>
      <path d="M10 31 V25 A14 14 0 0 1 38 25 V31" />
      <rect x="6" y="27" width="8" height="13" rx="3" />
      <rect x="34" y="27" width="8" height="13" rx="3" />
    </>
  ),
  code: <path d="M16 14 L6 24 L16 34 M32 14 L42 24 L32 34 M27 10 L21 38" />,
  keyboard: (
    <>
      <rect x="3" y="15" width="42" height="18" rx="3" />
      <path d="M7 20 H41 M7 24.5 H41" strokeDasharray="3 2" />
      <path d="M7 29 H11 M14 29 H32 M35 29 H41" />
    </>
  ),
  mouse: (
    <>
      <path d="M24 7 C 16 7 13 14 13 22 V29 C 13 36 18 41 24 41 S 35 36 35 29 V22 C 35 14 32 7 24 7 Z" />
      <path d="M24 7 V19 M13 19 H35" />
      <rect x="22" y="11" width="4" height="6" rx="2" />
    </>
  ),
  notebook: (
    <>
      <rect x="9" y="7" width="22" height="33" rx="2" />
      <path d="M9 12 H6 M9 18 H6 M9 24 H6 M9 30 H6 M9 36 H6" />
      <path d="M14 15 H26 M14 21 H26 M14 27 H22" />
      <path d="M33 39 L42 16 L45.5 17.5 L36.5 40.5 Z M33 39 L33.5 43 L36.5 40.5" />
    </>
  ),
};

// [shape, left %, top %, size px, rotation deg, shown on phones]
const DOODLES = [
  ['laptop', 3, 8, 46, -12, true],
  ['cup', 16, 4, 34, 10, false],
  ['headphones', 38, 6, 40, 8, false],
  ['code', 47, 30, 30, -10, false],
  ['keyboard', 56, 4, 46, 6, false],
  ['mouse', 74, 7, 32, -18, false],
  ['notebook', 90, 10, 40, 12, true],
  ['mouse', 2, 46, 30, 20, true],
  ['keyboard', 4, 78, 44, -8, false],
  ['headphones', 24, 88, 38, -14, false],
  ['laptop', 47, 80, 44, 8, false],
  ['notebook', 60, 90, 34, -10, false],
  ['cup', 82, 84, 32, -6, true],
  ['laptop', 93, 52, 40, -16, false],
  ['code', 92, 30, 26, 14, true],
  ['headphones', 48, 52, 30, 18, false],
];

/** "The person behind it" */
export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden border-t border-rule">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {DOODLES.map(([shape, x, y, size, r, phone], i) => (
          <svg
            key={i}
            viewBox="0 0 48 48"
            data-reveal="fade"
            className={`absolute ${phone ? '' : 'hidden lg:block'}`}
            style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, transform: `rotate(${r}deg)`, '--d': `${(i % 6) * 90}ms` }}
            fill="none"
            stroke="#cdc8bb"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {SHAPES[shape]}
          </svg>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:py-[110px]">
        <div data-reveal="left" className="flex justify-center lg:col-span-5">
          <figure className="relative w-[280px] -rotate-3 rounded bg-white px-4 pb-[60px] pt-4 shadow-[0_30px_50px_-28px_rgba(0,0,0,.45)] sm:w-[340px]">
            <Tape id="tape-about" className="left-1/2 top-[-16px] h-[30px] w-[110px] -translate-x-1/2 rotate-[4deg]" />
            <img
              src={imgSrc('/images/Me.webp')}
              alt="Hardik Ajmeriya, full-stack developer"
              width={864}
              height={1085}
              loading="lazy"
              decoding="async"
              className="block aspect-[4/5] w-full object-cover"
            />
            <figcaption className="absolute bottom-4 left-0 right-0 text-center font-hand text-[24px] text-[#3a3a3a]">
              Hardik, 2026 ☕
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 data-reveal="" className="sec-h">
            <span className="font-bold">The person</span>
            <br />
            <span className="font-light">behind it</span>
          </h2>
          <p data-reveal="" style={{ '--d': '100ms' }} className="mt-5 max-w-[520px] text-base leading-[1.7] text-[#3a3a3a]">
            I&rsquo;m Hardik — a full-stack developer with a DevOps side, working with clients worldwide. I don&rsquo;t use templates: I sit
            with how your business actually runs, then design and code the system around it myself. After launch I
            stay on to keep it fast, backed up and running.
          </p>
          <dl className="mt-7 grid max-w-[520px] grid-cols-2 gap-3">
            {ABOUT_FACTS.map((f, i) => (
              <div key={f.label} data-reveal="" style={{ '--d': `${200 + i * 80}ms` }} className="rounded-[14px] border border-rule bg-cream px-4 py-3.5">
                <dt className="text-xs text-[#5a5a5a]">{f.label}</dt>
                <dd className="font-display text-sm font-bold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal="" style={{ '--d': '500ms' }} className="mt-8 flex items-center gap-[18px]">
            <span className="-rotate-[4deg] font-hand text-[40px] leading-none text-coal" aria-hidden="true">
              Hardik A.
            </span>
            <a href="#contact" className="btn-dark">
              Say hello →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
