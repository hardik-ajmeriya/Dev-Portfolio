/**
 * The loading screen on the homepage: the logo writes itself, the yellow dot
 * drops in, the flow line draws, then the screen fades away.
 *
 * Pure CSS (see .loader in index.css), no JavaScript and no timers: it starts
 * at first paint from the prerendered HTML and is gone after ~1.9 s whether or
 * not the scripts have loaded. The page underneath renders normally the whole
 * time, so it never delays content. With reduced motion it is not shown.
 *
 * aria-hidden: it is decoration over a page that is already there; screen
 * readers go straight to the content.
 */
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-grid" />
      <span className="loader-meta left-6 top-6 md:left-10 md:top-10">Full-stack developer</span>
      <span className="loader-meta right-6 top-6 md:right-10 md:top-10">Portfolio · {new Date().getFullYear()}</span>
      <span className="loader-meta bottom-[88px] left-0 right-0 text-center text-[14px] text-coal md:bottom-10 md:left-10 md:right-auto md:text-left">
        <b className="font-bold">Websites</b> <span className="font-light">built around your business</span>
      </span>
      <span className="loader-meta bottom-14 left-0 right-0 flex items-center justify-center gap-2.5 md:bottom-11 md:left-auto md:right-10">
        Loading
        <span className="loader-bar">
          <i />
        </span>
      </span>

      <div className="loader-mark">
        <div className="whitespace-nowrap font-display text-[clamp(2.4rem,6.2vw,5.5rem)] leading-none tracking-[-0.02em] text-coal">
          <span className="loader-mask">
            <span className="font-bold">hardik</span>
          </span>
          <span className="loader-mask loader-mask-2">
            <span className="font-light">ajmeriya</span>
          </span>
          <span className="loader-dot font-bold text-sun">.</span>
        </div>
        <svg className="loader-line" viewBox="0 0 400 24">
          <circle cx="6" cy="14" r="5" fill="#FFC21A" />
          <path d="M6 14 C 110 2, 260 2, 390 12" fill="none" stroke="#FFC21A" strokeWidth="3.5" strokeLinecap="round" />
          <path
            className="tip"
            d="M378 4 L391 12 L379 21"
            fill="none"
            stroke="#FFC21A"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
