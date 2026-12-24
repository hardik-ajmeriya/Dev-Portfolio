import { imgSrc, imgSrcSet } from '../../lib/images';

/*
 * Small pieces shared by the homepage sections: realistic device frames,
 * the Figma-style cursor tag, the white washi tape and hand-drawn arrows.
 * The frame styling itself is in index.css (.lid, .base, .iph).
 */

/** A MacBook-style laptop around a 3:2 screenshot (cropped to 16:10, top-aligned). */
export function Laptop({ src, alt, sizes, priority = false }) {
  return (
    <div>
      <div className="lid">
        <span className="cam" aria-hidden="true" />
        <img
          className="scr"
          src={imgSrc(src)}
          srcSet={imgSrcSet(src)}
          sizes={sizes}
          alt={alt}
          width={1536}
          height={960}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
        />
      </div>
      <div className="base" aria-hidden="true" />
    </div>
  );
}

/** An iPhone-style frame around a 390x844 phone capture. */
export function Phone({ src, alt, priority = false }) {
  return (
    <div className="iph">
      <div className="in">
        <span className="isl" aria-hidden="true" />
        <img
          className="scr"
          src={imgSrc(src)}
          alt={alt}
          width={390}
          height={844}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    </div>
  );
}

/** "Hardik" / "Client" cursor, as in a shared Figma file. Decorative. */
export function CursorTag({ label, color = '#7B61FF', className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute z-[6] ${className}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" className="block drop-shadow-[0_2px_3px_rgba(0,0,0,.25)]">
        <path d="M3 2 L18 10 L11 12 L8 19 Z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span
        className="-mt-1 ml-4 inline-block whitespace-nowrap rounded-[4px_10px_10px_10px] px-[9px] py-1 font-display text-[11px] font-semibold text-white"
        style={{ background: color }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * White, slightly see-through washi tape with torn edges and a sheen.
 * `id` must be unique on the page: it names the SVG filters.
 */
export function Tape({ id, className = '', style }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 34"
      preserveAspectRatio="none"
      className={`absolute overflow-visible ${className}`}
      style={style}
    >
      <defs>
        <filter id={`${id}-edge`} x="-5%" y="-30%" width="110%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="3" seed="3" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .22 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".38" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".05" />
          <stop offset="1" stopColor="#000" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <g filter={`url(#${id}-edge)`}>
        <rect x="2" y="3" width="116" height="28" fill="#000" opacity=".16" transform="translate(1.5 2.5)" />
        <rect x="2" y="3" width="116" height="28" fill="#f4f2ec" fillOpacity=".72" stroke="#cfcbc0" strokeOpacity=".9" strokeWidth=".8" />
        <rect x="2" y="3" width="116" height="28" fill={`url(#${id}-sheen)`} />
        <path d="M14 3 L34 3 L22 31 L2 31 Z" fill="#fff" fillOpacity=".45" />
        <path d="M40 3 L46 3 L34 31 L28 31 Z" fill="#fff" fillOpacity=".35" />
        <rect x="2" y="3" width="116" height="28" fill="#fff" filter={`url(#${id}-grain)`} opacity=".5" />
        <path d="M2 4 H118" stroke="#fff" strokeOpacity=".9" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Handwritten note in Caveat. */
export function Note({ children, className = '', ...rest }) {
  return (
    <span {...rest} className={`whitespace-nowrap font-hand text-[23px] leading-none text-coal ${className}`}>
      {children}
    </span>
  );
}

/** Small line icon from public/images (icon-*.svg / tech-*.svg). Decorative. */
export function Icon({ file, size = 22, className = '' }) {
  return (
    <img
      src={imgSrc(`/images/${file}`)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={className}
      style={{ width: size, height: size }}
    />
  );
}
