/**
 * Toolbar fill — colours what iOS Safari shows under its see-through bottom
 * toolbar while a full-screen overlay (the contact drawer, the mobile menu) is
 * open.
 *
 * iOS 26 Safari draws the page's next stretch of scrolling content under the
 * toolbar, below the visible area. With an overlay open, that's the page behind
 * it, which shows through and doesn't match. Fixed elements are never drawn
 * there, so this places an ordinary block in the page, just below the visible
 * area, in the overlay's colour. Page scroll is locked while these overlays are
 * open, so it stays put.
 */

let fill: HTMLDivElement | null = null;

export const showToolbarFill = (color: string) => {
  if (!fill) {
    fill = document.createElement('div');
    fill.setAttribute('aria-hidden', 'true');
    fill.style.cssText = 'position:absolute;left:0;right:0;height:200px;z-index:46;pointer-events:none';
    document.body.append(fill);
  }
  fill.style.top = `${window.scrollY + window.innerHeight}px`;
  fill.style.backgroundColor = color;
  fill.hidden = false;
};

export const hideToolbarFill = () => {
  if (fill) fill.hidden = true;
};
