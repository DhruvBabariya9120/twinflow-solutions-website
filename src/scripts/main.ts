import { initHeader } from './header';
import { initContactForm } from './contact';
import { initMarquee } from './marquee';

declare global {
  interface Window {
    /** Set when the animation script starts */
    __tfReady?: boolean;
    /** Set by the safety net in Base.astro when the animation script took too long */
    __tfLate?: boolean;
  }
}

// Small, and needed straight away
initHeader();
initContactForm();
initMarquee();

// The project filter (work page only) and the animations (GSAP, smooth scrolling, the strand drawing)
// are loaded separately, after the page has painted, so they never hold up the first view.
if (document.querySelector('[data-filters]')) {
  import('./work-filter').then((m) => m.initWorkFilter());
}

const whenIdle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 200);

whenIdle(() => {
  import('./motion').then((m) => m.initMotion());
});
