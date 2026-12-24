import { PERSON } from '../../data/seo';
import { wa, WHATSAPP_DISPLAY } from '../../data/home';

/** Line illustration: a happy customer, their phone showing "Your plan is ready". */
function Customer() {
  return (
    <svg
      role="img"
      aria-label="Line illustration of a happy customer whose phone shows their website plan is ready"
      viewBox="-70 0 340 310"
      className="w-full max-w-[290px] overflow-visible"
      fill="none"
      stroke="#141414"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M150 92 C 190 40, 250 70, 222 112 C 200 142, 168 108, 196 76 C 214 56, 236 50, 250 44" strokeDasharray="5 7" strokeWidth="1.6" />
      <g transform="translate(232 18) rotate(18)">
        <path d="M0 18 L44 0 L30 40 L20 26 Z" fill="#fff" />
        <path d="M20 26 L44 0" />
        <path d="M20 26 L22 38 L30 40" />
      </g>
      <g transform="rotate(-8 100 180)">
        <rect x="40" y="70" width="128" height="220" rx="24" fill="#fff" />
        <rect x="84" y="80" width="40" height="9" rx="4.5" fill="#141414" />
        <path d="M54 106 H 154" strokeWidth="1.4" />
        <circle cx="64" cy="98" r="5" fill="#141414" stroke="none" />
        <rect x="54" y="118" width="80" height="30" rx="10" fill="#f5f4f0" />
        <path d="M64 129 H 118 M64 138 H 102" strokeWidth="1.6" />
        <rect x="74" y="158" width="82" height="30" rx="10" fill="#141414" />
        <path d="M84 169 H 144 M84 178 H 126" stroke="#fff" strokeWidth="1.6" />
        <rect x="54" y="198" width="100" height="48" rx="12" fill="#fff" />
        <circle cx="72" cy="222" r="11" fill="#ffc21a" />
        <circle cx="68.5" cy="219.5" r="1.4" fill="#141414" stroke="none" />
        <circle cx="75.5" cy="219.5" r="1.4" fill="#141414" stroke="none" />
        <path d="M67 225 C 69.5 228.5, 74.5 228.5, 77 225" strokeWidth="1.6" />
        <text x="88" y="218" stroke="none" fill="#141414" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="10">
          Your plan
        </text>
        <text x="88" y="231" stroke="none" fill="#141414" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="10">
          is ready ✓
        </text>
        <rect x="54" y="254" width="100" height="22" rx="11" fill="#22c55e" stroke="#141414" />
        <text x="104" y="269" textAnchor="middle" stroke="none" fill="#fff" fontFamily="Poppins, sans-serif" fontWeight="600" fontSize="10">
          Let&rsquo;s start
        </text>
      </g>
      <g transform="translate(-34 196)">
        <path d="M8 104 C 8 74, 22 62, 46 62 C 70 62, 84 74, 84 104" fill="#141414" />
        <path d="M36 62 L46 76 L56 62" stroke="#fff" strokeWidth="1.6" />
        <circle cx="46" cy="38" r="22" fill="#fff" />
        <path d="M25 32 C 28 14, 62 12, 67 30 C 58 24, 40 22, 25 32 Z" fill="#141414" />
        <circle cx="39" cy="40" r="1.8" fill="#141414" stroke="none" />
        <circle cx="53" cy="40" r="1.8" fill="#141414" stroke="none" />
        <path d="M38 48 C 42 54, 50 54, 54 48" strokeWidth="1.8" />
        <path d="M82 92 C 92 80, 96 62, 100 48" />
        <path d="M96 42 l4 6 l5 -4 M100 48 l-2 -9" />
        <path d="M108 30 l6 -4 M110 40 l8 0 M106 22 l3 -7" strokeWidth="1.6" />
      </g>
      <g transform="translate(-66 132)">
        <rect x="0" y="0" width="92" height="30" rx="15" fill="#fff" />
        <path d="M24 30 L20 40 L34 30" fill="#fff" />
        <text x="46" y="19" textAnchor="middle" stroke="none" fill="#141414" fontFamily="Caveat, cursive" fontWeight="700" fontSize="17">
          That was easy!
        </text>
      </g>
      <path d="M22 120 l6 0 M25 117 l0 6" strokeWidth="1.8" />
      <path d="M196 230 l8 0 M200 226 l0 8" strokeWidth="1.8" />
      <circle cx="30" cy="250" r="3" fill="#141414" stroke="none" />
    </svg>
  );
}

/** The yellow "Let's build around it" block. The enquiry form sits below it. */
export default function ContactCta() {
  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-4 py-20 md:px-8 lg:py-[100px]">
      <div data-reveal="scale" className="relative grid items-center gap-8 overflow-hidden rounded-[30px_30px_30px_80px] bg-sun px-6 py-12 sm:px-12 lg:grid-cols-12 lg:gap-6 lg:rounded-[36px_36px_36px_140px] lg:py-[72px] lg:pl-[120px] lg:pr-[72px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 200"
          data-reveal="draw"
          style={{ '--d': '500ms' }}
          className="absolute left-10 top-10 hidden h-[200px] w-[60px] lg:block"
          fill="none"
          stroke="#141414"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <circle cx="20" cy="6" r="4" fill="#fff" />
          <path d="M20 10 V 150 C 20 175, 40 180, 60 180" />
          <path d="M52 172 L62 180 L52 188" />
        </svg>

        <div data-reveal="" style={{ '--d': '200ms' }} className="lg:col-span-5">
          <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] leading-[1.1] tracking-[-0.015em]">
            <span className="font-light">Your business works differently.</span>
            <br />
            <span className="font-bold">Let&rsquo;s build around it.</span>
          </h2>
          <p className="mt-[18px] max-w-[460px] text-base leading-[1.6]">
            Tell me how you take orders today. You&rsquo;ll get a fixed quote within 24 hours.
          </p>
        </div>

<svg aria-hidden="true" data-reveal="draw" style={{ '--d': '600ms' }} viewBox="0 0 80 64" className="-my-4 ml-auto mr-8 h-[56px] w-[70px] overflow-visible lg:hidden" fill="none" stroke="#141414" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="6" r="3.5" fill="#fff" /><path d="M10 9 C 30 14, 60 22, 62 54" /><path d="M53 46 L62 57 L70 45" /></svg>
        <div data-reveal="scale" style={{ '--d': '350ms' }} className="hidden justify-center sm:flex lg:col-span-3">
          <Customer />
        </div>

        <div data-reveal="right" style={{ '--d': '450ms' }} className="flex flex-col gap-2.5 lg:col-span-4">
          <div className="mb-1.5 rounded-[18px_18px_18px_4px] bg-white px-4 py-3.5 shadow-[0_18px_30px_-18px_rgba(0,0,0,.45)]">
            <div className="flex items-center gap-2.5 border-b border-rule pb-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-coal font-display text-sm font-semibold text-white">
                H
                <span className="absolute -bottom-px -right-px h-[11px] w-[11px] rounded-full border-2 border-white bg-[#22c55e]" />
              </span>
              <span className="text-xs leading-[1.3]">
                <b className="block font-display text-[13px]">Hardik Ajmeriya</b>
                <span className="text-[#4a4a4a]">Replies within 24 hrs · Mon–Sat</span>
              </span>
            </div>
            <p className="mb-2 mt-2.5 rounded-[4px_14px_14px_14px] bg-cream2 px-3 py-[9px] text-[13px] leading-[1.45] text-[#2a2a2a]">
              Hi! Tell me how you take orders today — I&rsquo;ll suggest what to build and send a fixed quote.
            </p>
            <span aria-hidden="true" className="inline-flex gap-1 rounded-full bg-cream2 px-3 py-2">
              <i className="typing h-1.5 w-1.5 rounded-full bg-[#8a8a8a]" />
              <i className="typing h-1.5 w-1.5 rounded-full bg-[#8a8a8a] [animation-delay:.15s]" />
              <i className="typing h-1.5 w-1.5 rounded-full bg-[#8a8a8a] [animation-delay:.3s]" />
            </span>
          </div>

          <a
            href={wa("Hi Hardik, I'd like to discuss a new project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 rounded-[14px] bg-coal px-[18px] py-4 text-white transition-transform hover:-translate-y-0.5"
          >
            <span aria-hidden="true" className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#22c55e] text-[17px]">
              ✆
            </span>
            <span>
              <b className="block font-display text-sm">Chat on WhatsApp</b>
              <span className="text-xs text-[#cfcfcf]">{WHATSAPP_DISPLAY}</span>
            </span>
          </a>
          <a
            href={`mailto:${PERSON.email}`}
            className="flex items-center gap-3.5 rounded-[14px] bg-white px-[18px] py-4 transition-transform hover:-translate-y-0.5"
          >
            <span aria-hidden="true" className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-cream2 text-base">
              ✉
            </span>
            <span>
              <b className="block font-display text-sm">Email me</b>
              <span className="text-xs text-[#5a5a5a]">{PERSON.email}</span>
            </span>
          </a>
          <a
            href="/estimate"
            className="flex items-center gap-3.5 rounded-[14px] bg-white/55 px-[18px] py-4 transition-transform hover:-translate-y-0.5"
          >
            <span aria-hidden="true" className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-white text-base">
              ₹
            </span>
            <span>
              <b className="block font-display text-sm">Instant estimate</b>
              <span className="text-xs text-[#3a3a3a]">Price in 2 minutes</span>
            </span>
          </a>
          <a href="#enquiry" className="mt-1 text-center text-[13px] font-semibold underline underline-offset-2">
            Or fill in the project form ↓
          </a>
        </div>
      </div>
    </section>
  );
}
