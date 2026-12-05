import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(Flip, ScrollTrigger);

/** Filter the work grid by project type (static / dynamic / SaaS), animating cards into place. */
export function initWorkFilter() {
  const filters = document.querySelector<HTMLElement>('[data-filters]');
  const grid = document.querySelector<HTMLElement>('[data-work-grid]');
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  if (!filters || !grid) return;

  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-project]'));
  const buttons = Array.from(filters.querySelectorAll<HTMLButtonElement>('[data-filter]'));

  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const key = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      const animate = !document.documentElement.classList.contains('no-motion');
      const state = animate ? Flip.getState(cards) : null;

      let shown = 0;
      cards.forEach((card) => {
        const match = key === 'all' || card.dataset.type === key;
        card.classList.toggle('is-hidden', !match);
        if (match) shown++;
      });
      if (status) status.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}`;

      if (state) {
        Flip.from(state, {
          duration: 0.7,
          ease: 'power3.inOut',
          absolute: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.25 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      } else {
        gsap.set(cards, { clearProps: 'opacity,transform' });
        ScrollTrigger.refresh();
      }
    }),
  );
}
