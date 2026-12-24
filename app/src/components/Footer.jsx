// From seo.js rather than Contact.jsx: importing Contact here would pull the
// whole contact form into every page's JavaScript.
import { PERSON } from '../data/seo';
import Wordmark from './brand/Wordmark';

const WHATSAPP = 'https://wa.me/919574255382';

export default function Footer({ page = 'home' }) {
  const base = page === 'home' ? '' : '/';
  const year = new Date().getFullYear();

  const columns = [
    {
      title: 'Services',
      links: [
        ['Custom websites', `${base}#services`],
        ['Online stores', `${base}#services`],
        ['Quotes & bookings', `${base}#services`],
        ['Admin panels', `${base}#services`],
        ['Hosting & DevOps', `${base}#services`],
      ],
    },
    {
      title: 'Work',
      links: [
        ['Parda Studio', 'https://parda-studio.vercel.app/'],
        ['ForgeLine OS', 'https://forgeline-os.vercel.app/'],
        ['VARAKH', 'https://varakh.vercel.app/'],
        ['All work', `${base}#work`],
      ],
    },
    {
      title: 'Get in touch',
      links: [
        [PERSON.email, `mailto:${PERSON.email}`],
        ['+91 95742 55382', WHATSAPP],
        ['Packages & prices', '/packages'],
        ['Instant cost estimate', '/estimate'],
        ['Résumé', '/resume'],
      ],
    },
  ];

  const socials = [
    ['GH', 'GitHub', 'https://github.com/hardik-ajmeriya'],
    ['in', 'LinkedIn', 'https://www.linkedin.com/in/hardik-ajmeriya'],
    ['@', 'Email', `mailto:${PERSON.email}`],
  ];

  const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

  return (
    <footer className="bg-[#111113] text-[#b8b8bd]">
      <div className="mx-auto max-w-[1200px] px-6 pt-14 md:px-8 lg:pt-20">
        <div className="grid gap-10 border-b border-[#2a2a2e] pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          <div data-reveal="" className="lg:col-span-4">
            <a href={page === 'home' ? '#top' : '/'} className="inline-flex">
              <Wordmark dark className="text-[24px]" />
              <span className="sr-only"> (Hardik Ajmeriya), home</span>
            </a>
            <p className="mb-[22px] mt-[18px] max-w-[300px] text-sm leading-[1.65]">
              Custom websites and web apps for businesses worldwide, run on
              infrastructure I set up and maintain.
            </p>
            <div className="flex gap-2">
              {socials.map(([short, label, href]) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...ext(href)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#2f2f34] text-[13px] font-semibold text-white transition-colors hover:border-sun hover:text-sun"
                >
                  {short}
                </a>
              ))}
            </div>
          </div>
          {columns.map((c, i) => (
            <div
              key={c.title}
              data-reveal=""
              style={{ '--d': `${100 + i * 100}ms` }}
              className={`flex flex-col gap-3 text-sm ${i === 0 ? 'lg:col-span-2 lg:col-start-6' : i === 1 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
            >
              <b className="mb-1.5 font-display text-[13px] uppercase tracking-[.06em] text-white">{c.title}</b>
              {c.links.map(([label, href]) => (
                <a key={label} href={href} {...ext(href)} className="w-fit py-0.5 transition-colors hover:text-white">
                  {label}
                </a>
              ))}
              {i === 2 ? (
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  Taking new projects
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <p
          aria-hidden="true"
          data-reveal=""
          className="overflow-hidden whitespace-nowrap pb-[18px] pt-10 text-center font-display text-[clamp(44px,9.2vw,112px)] font-bold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_#44444a]"
        >
          hardikajmeriya<span className="text-sun [-webkit-text-stroke:0]">.</span>
        </p>

        <div className="flex flex-wrap justify-between gap-5 border-t border-[#2a2a2e] pb-[30px] pt-[26px] text-[13px]">
          <span>© {year} Hardik Ajmeriya</span>
          <span className="flex gap-[22px]">
            <span className="hidden sm:inline">Built with React · Deployed on Cloudflare</span>
            <a href="#top" className="text-white">
              Back to top ↑
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
