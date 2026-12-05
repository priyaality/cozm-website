/**
 * Browser tint — keeps the browser's own bars the colour of the page behind
 * them, instead of a fixed butter (the static theme-color in Seo.astro).
 *
 * Safari (iOS 26 included) and Chrome on Android colour their bars from the
 * theme-color meta and/or the page's background (the canvas, which shows past
 * the end of the page and under iOS's floating toolbar). So, as the page
 * scrolls or changes state, this reads the colour actually painted at the top
 * and bottom edges of the screen (the header, the contact drawer, the hero,
 * whichever section is there) and sets:
 *   - theme-color and the <body> background ← the top edge (iOS 26 Safari's
 *     status-bar tint doesn't follow theme-color or <html> alone)
 *   - <html> background ← the bottom edge (shows past the page's ends and
 *     under the floating toolbar)
 * Every section paints its own background, so neither of these backgrounds
 * shows on the page itself.
 */

const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const root = document.documentElement;

/** The opaque background colour painted at (x, y): the topmost visible element with one. */
const colourAt = (y: number): string | null => {
  for (const el of document.elementsFromPoint(innerWidth / 2, y)) {
    const style = getComputedStyle(el);
    if (Number(style.opacity) < 0.5 || style.visibility === 'hidden') continue;
    const bg = style.backgroundColor;
    const alpha = bg.match(/rgba?\([^)]*,\s*([\d.]+)\)$/);
    if (bg === 'transparent' || (alpha && Number(alpha[1]) < 0.5)) continue;
    return bg;
  }
  return null;
};

let queued = false;
const sync = () => {
  queued = false;
  const top = colourAt(1);
  const bottom = colourAt(innerHeight - 1);
  if (top && meta && meta.content !== top) meta.content = top;
  if (top && document.body.style.backgroundColor !== top) document.body.style.backgroundColor = top;
  if (bottom && root.style.backgroundColor !== bottom) root.style.backgroundColor = bottom;
};
const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(sync);
};
/** After a state change: now, and again once colour fades (300ms) and the contact drawer (700ms) settle. */
const settle = () => {
  queue();
  setTimeout(queue, 350);
  setTimeout(queue, 900);
};

addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
addEventListener('load', settle);
// The header's tone and menu, the contact drawer, the hero intro and page transition all live in attributes.
new MutationObserver(settle).observe(root, {
  attributes: true,
  attributeFilter: ['class', 'data-contact', 'data-curtain'],
});
const header = document.getElementById('site-header');
if (header) {
  new MutationObserver(settle).observe(header, {
    attributes: true,
    attributeFilter: ['data-tone', 'data-scrolled', 'data-menu-open'],
  });
}
settle();
