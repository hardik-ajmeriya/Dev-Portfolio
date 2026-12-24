/**
 * Scroll animations for the whole site — both directions.
 *
 * Mark an element with data-reveal and it animates in whenever it scrolls
 * into view, scrolling down OR up, and quietly resets once it has left the
 * screen so it plays again next time. It also knows which side it came from:
 * scrolling down, things rise up from below; scrolling back up, they drop in
 * from above.
 *
 * Variants (the attribute's value):
 *   ""      rise / drop and fade (default)
 *   left    slide in from the left        right  slide in from the right
 *   scale   grow in slightly               fade   fade only (for rotated items)
 *   draw    hand-drawn SVG lines draw on as they enter and un-draw as they leave
 * Stagger with a CSS variable: style={{ '--d': '120ms' }}.
 *
 * Built to fail safe:
 *  - The prerendered HTML shows everything. Nothing is hidden until this has
 *    run (it adds html.reveal-on), so no-JS visitors and crawlers see it all.
 *  - Whatever is already on screen when it starts is marked shown first, so
 *    nothing visible blinks out and back in.
 *  - Reduced motion or no IntersectionObserver: it does nothing.
 *  - Two observers give hysteresis: an element shows once 10% of it is in
 *    view, but only resets when it is completely off screen, so nothing
 *    flickers at the edge of the viewport.
 *
 * Only opacity and transform are animated, so it stays at full frame rate.
 */
export function initReveal() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof IntersectionObserver === 'undefined') return;

  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!els.length) return;

  // Hand-drawn lines: measure every path as length 1 (pathLength), so a short
  // arrowhead and a long curve draw at the same pace, and mark everything
  // after the first path (arrowheads, little "+" marks) as a head. The first
  // path is always the curve, drawn tail to tip; heads follow once it lands.
  els
    .filter((el) => el.getAttribute('data-reveal') === 'draw')
    .forEach((svg) => {
      svg.querySelectorAll('path').forEach((path, i) => {
        path.setAttribute('pathLength', '1');
        if (i > 0) path.setAttribute('data-head', '');
      });
    });

  // Already visible: show without animating.
  const vh = window.innerHeight;
  els.forEach((el) => {
    const r = el.getBoundingClientRect();
    const onScreen = r.top < vh && r.bottom > 0;
    // Hand-drawn lines on screen still draw themselves on (after their --d
    // delay, e.g. once the loading screen has gone); everything else on
    // screen is simply shown.
    if (onScreen && el.getAttribute('data-reveal') !== 'draw') el.setAttribute('data-in', '');
    else el.setAttribute('data-from', r.top >= vh ? 'below' : 'above');
  });

  // Apply the hidden starting state with transitions switched off (so lines
  // jump straight to un-drawn instead of animating there), commit it, then
  // switch transitions back on. On-screen lines then really draw themselves.
  const root = document.documentElement;
  root.classList.add('reveal-on', 'reveal-init');
  void document.body.offsetHeight;
  root.classList.remove('reveal-init');
  void document.body.offsetHeight;

  // Show: 10% visible, a little inside the bottom/top edges.
  const show = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.setAttribute('data-in', '');
        // Hand-drawn lines also UN-draw as they leave, while still visible,
        // and draw on again when they come back — in both directions.
        else if (e.target.getAttribute('data-reveal') === 'draw') e.target.removeAttribute('data-in');
      });
    },
    { rootMargin: '-6% 0px -6% 0px', threshold: 0.1 }
  );

  // Reset: completely off screen. Remember which side it left by, so it
  // comes back in from that side.
  const reset = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) return;
      const t = e.target;
      t.removeAttribute('data-in');
      // Long delays only exist to wait for the loading screen (hero lines).
      // Coming back later, they should draw straight away.
      if (parseFloat(getComputedStyle(t).getPropertyValue('--d')) > 1000) t.style.setProperty('--d', '150ms');
      t.setAttribute('data-from', e.boundingClientRect.top < 0 ? 'above' : 'below');
    });
  });

  els.forEach((el) => {
    show.observe(el);
    reset.observe(el);
  });
}
