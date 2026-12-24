/**
 * Smooth (eased) scrolling for mouse wheels and trackpads, using Lenis.
 *
 * Only on devices with a fine pointer (desktop / laptop). Phones and tablets
 * already have smooth, momentum-based native scrolling, and hijacking touch
 * scrolling feels worse, not better. Skipped entirely for visitors who ask
 * for reduced motion.
 *
 * Lenis runs on requestAnimationFrame, so it moves at the screen's own refresh
 * rate: 60 fps on a 60 Hz screen, 120 fps on a 120 Hz one, 144+ on gaming
 * monitors. It is loaded after the page has hydrated, as its own small chunk,
 * so it never delays the first paint.
 *
 * In-page links (#work, #prices…) are eased too and stop below the fixed header.
 * Anything with data-lenis-prevent (e.g. a scrollable menu) scrolls natively.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  import('lenis').then(({ default: Lenis }) => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1, // lower = floatier; 0.1 is smooth but still responsive
      wheelMultiplier: 1,
      // Lenis already honours the CSS scroll-padding-top (90px) that clears
      // the fixed header, so no extra offset is needed here.
      anchors: true,
      prevent: (node) => Boolean(node.closest && node.closest('[data-lenis-prevent]')),
    });
    // The navbar pauses it while the full-screen menu is open.
    window.__lenis = lenis;
  });
}
