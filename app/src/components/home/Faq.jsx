import { faqs } from '../../data/faq';
import { wa } from '../../data/home';

/**
 * "Questions, answered". Native <details>, so it opens without JavaScript and
 * every answer is in the prerendered HTML. The text comes from faq.js, which
 * must match the FAQPage JSON-LD in index.html.
 */
export default function Faq() {
  return (
    <section id="faq" className="border-t border-rule bg-cream">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:gap-8 lg:py-[100px]">
        <div data-reveal="left" className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2rem,6vw,2.5rem)] leading-[1.12]">
            <span className="font-bold">Questions,</span>
            <br />
            <span className="font-light">answered</span>
          </h2>
          <p className="mb-6 mt-[18px] text-[15px] leading-[1.65] text-[#4a4a4a]">
            Can&rsquo;t find yours? Ask me on WhatsApp — I reply within 24 hours, Monday to Saturday.
          </p>
          <a
            href={wa('Hi Hardik, I have a question about a website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl bg-[#3a3a3a] px-[18px] py-3.5 text-[13px] text-white transition-colors hover:bg-coal"
          >
            <b className="font-display">?!</b> Ask a question ↗
          </a>
        </div>
        <div className="flex flex-col gap-2.5 lg:col-span-7 lg:col-start-6">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} data-reveal="" style={{ '--d': `${i * 70}ms` }} className="faq group rounded-2xl border border-rule bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-[22px] py-5 text-left font-display text-[15px] font-medium text-coal">
                {f.q}
                <span
                  aria-hidden="true"
                  className="inline-flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[9px] bg-cream2 text-base group-open:bg-sun"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="px-[22px] pb-[22px] text-sm leading-[1.65] text-[#4a4a4a]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
