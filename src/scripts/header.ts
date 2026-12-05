export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  // Solid background once scrolled; hide while scrolling down, show when scrolling up
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 20);
    if (!header.classList.contains('menu-open')) {
      if (y > lastY + 4 && y > 400) header.classList.add('is-hidden');
      else if (y < lastY - 4 || y <= 400) header.classList.remove('is-hidden');
    }
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const btn = header.querySelector<HTMLButtonElement>('[data-menu-btn]');
  const menu = header.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!btn || !menu) return;

  const setOpen = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    header.classList.toggle('menu-open', open);
    header.classList.remove('is-hidden');
    document.documentElement.classList.toggle('menu-locked', open);
    window.dispatchEvent(new CustomEvent('tf:menu', { detail: open }));
  };

  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      btn.focus();
    }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && setOpen(false));
}
