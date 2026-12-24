import versions from 'virtual:image-versions';

/**
 * IMAGE URLS
 * ---------------------------------------------------------------
 * Every <img> on the page that points at /images/ should get its URL from
 * here, for two reasons:
 *
 * 1. VERSIONED URLS. imgSrc() appends a hash of the file's contents
 *    (?v=3f9c1a0b2e, see vite.config.js). public/_headers caches /images/*
 *    for a year, which is only safe because of this: change a screenshot and
 *    its URL changes with it. A hardcoded "/images/foo.webp" would be cached
 *    for a year unversioned — scripts/preflight.mjs fails the build check if
 *    the page ships one.
 *
 * 2. RIGHT-SIZED FILES. scripts/optimise-images.py writes 768px, 320px and
 *    160px copies beside every 1536px screenshot. imgSrcSet() lists them so the
 *    browser downloads the smallest one that is sharp at the size it draws:
 *    a phone showing a 362px-wide frame gets the 768px file, a 78px thumbnail
 *    gets the 160px one. Before this, a phone downloaded eleven 1536px
 *    screenshots (about 1 MB) for galleries it had not scrolled to yet.
 *
 * A missing variant is simply left out of the srcset, so an image added
 * without running the optimise script still works — it is just bigger.
 */

/** Widths the optimise script writes beside each 1536px screenshot. */
const WIDTHS = [160, 320, 768];
const FULL = 1536;

const withVersion = (file) => (versions[file] ? `/images/${file}?v=${versions[file]}` : `/images/${file}`);

/** "/images/foo.webp" -> "/images/foo.webp?v=…". Other URLs pass through untouched. */
export function imgSrc(src) {
  if (!src.startsWith('/images/')) return src;
  return withVersion(src.slice('/images/'.length));
}

/** The srcset for a 1536px screenshot, or undefined if it has no smaller copies. */
export function imgSrcSet(src) {
  const m = /^\/images\/(.+)\.webp$/.exec(src);
  if (!m) return undefined;
  const set = WIDTHS.filter((w) => versions[`${m[1]}-${w}w.webp`]).map(
    (w) => `${withVersion(`${m[1]}-${w}w.webp`)} ${w}w`
  );
  if (!set.length) return undefined;
  set.push(`${imgSrc(src)} ${FULL}w`);
  return set.join(', ');
}

/*
 * `sizes` values: how wide each kind of image is drawn, so the browser can
 * pick from the srcset before layout. Derived from the Tailwind classes:
 *   .shell is max 1500px with 24px padding (40px from md); the featured
 *   project grid is 1fr / 1.25fr with an 80px gap from lg; the index panel is
 *   1.2fr / 1fr with a 56px gap.
 */
export const SIZES = {
  frame: '(min-width: 1500px) 745px, (min-width: 1024px) calc(55.6vw - 89px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)',
  thumb: '78px',
  preview: '340px',
  panel: '(min-width: 1500px) 745px, (min-width: 1024px) calc(54.5vw - 74px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)',
};
