import { initHeader } from './header';
import { initWorkFilter } from './work-filter';
import { initContactForm } from './contact';
import { initMarquee } from './marquee';
import { initMotion } from './motion';

declare global {
  interface Window {
    __tfReady?: boolean;
  }
}

window.__tfReady = true;
initHeader();
initWorkFilter();
initContactForm();
initMarquee();
initMotion();
