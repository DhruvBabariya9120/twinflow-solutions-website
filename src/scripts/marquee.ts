/** Keep the client logo strip at the same gentle speed on every screen: a wider strip gets a longer loop. */
export function initMarquee() {
  const groups = document.querySelectorAll<HTMLElement>('.marquee__group');
  if (!groups[0]) return;
  const PX_PER_SECOND = 45;
  const setSpeed = () => {
    const width = groups[0].offsetWidth;
    if (width) groups.forEach((g) => (g.style.animationDuration = `${Math.max(18, width / PX_PER_SECOND)}s`));
  };
  new ResizeObserver(setSpeed).observe(groups[0]);
}
