import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';
import { Flow } from './flow';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
// Smooth scrolling only helps with a mouse or trackpad; phones keep their own native scrolling,
// which is smoother and saves downloading and running Lenis.
const finePointer = window.matchMedia('(pointer: fine)').matches;
const smallScreen = window.innerWidth < 900;

let lenis: Lenis | null = null;
let ctx: gsap.Context | null = null;
let motionOn = false;
const flows: { flow: Flow; el: HTMLCanvasElement }[] = [];

const num = (v: string | undefined, fallback: number) => (v === undefined || v === '' ? fallback : Number(v));
const onTick = (time: number) => lenis?.raf(time * 1000);
const whenIdle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 800 }) : setTimeout(fn, 100);

function storedPref(): 'on' | 'off' | null {
  try {
    const v = localStorage.getItem('tf-motion');
    return v === 'on' || v === 'off' ? v : null;
  } catch {
    return null;
  }
}

function createFlows() {
  document.querySelectorAll<HTMLCanvasElement>('[data-flow]').forEach((el) => {
    const d = el.dataset;
    const flow = new Flow(el, {
      merge: num(d.merge, 0.7),
      mergeEnd: num(d.mergeEnd, 0.35),
      center: num(d.center, 0.55),
      intensity: num(d.intensity, 1),
      strands: smallScreen ? 9 : 14,
      // Phones draw the strands at 30 frames a second: it looks the same and halves the work
      fps: smallScreen ? 30 : 60,
    });
    flows.push({ flow, el });
  });
}

async function startLenis() {
  if (!finePointer || lenis) return;
  const { default: LenisClass } = await import('lenis');
  if (!motionOn || lenis) return; // motion was paused while it downloaded
  lenis = new LenisClass({ lerp: 0.1, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
}

function stopLenis() {
  gsap.ticker.remove(onTick);
  lenis?.destroy();
  lenis = null;
}

/** Everything created in here is undone by ctx.revert() when motion is paused. */
function build() {
  // 1. Section headings rise line by line from behind a mask
  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        // room for italic overhang and descenders inside each line's mask
        if (self.masks?.length) gsap.set(self.masks, { paddingRight: '0.12em', marginRight: '-0.12em', paddingBottom: '0.1em', marginBottom: '-0.1em' });
        return gsap.from(self.lines, {
          yPercent: 115,
          duration: 1.05,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      },
    });
  });

  // 2. Simple fade-up reveals
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: 'power3.out',
      delay: num(el.dataset.delay, 0),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // 3. Lists whose items arrive one after another
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((list) => {
    gsap.from(list.children, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: list, start: 'top 85%', once: true },
    });
  });

  // 4. Project cards: screenshot first, then the copy
  gsap.utils.toArray<HTMLElement>('[data-project]').forEach((card) => {
    gsap.from(card.querySelectorAll('.project__media, .project__body'), {
      opacity: 0,
      y: 60,
      duration: 1.1,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: card, start: 'top 85%', once: true },
    });
  });

  // 5. Manifesto: words brighten as you scroll. The copy that animates is hidden from screen readers
  //    (they read a plain copy), so SplitText adds no ARIA. The dim colour still passes contrast checks.
  const manifesto = document.querySelector<HTMLElement>('[data-scrub-words]');
  if (manifesto) {
    const split = SplitText.create(manifesto, { type: 'words', aria: 'none' });
    gsap.fromTo(
      split.words,
      { color: '#7f7c75' },
      {
        color: '#eeece6',
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: manifesto, start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    );
  }

  // 6. Process: rail fills, steps light up
  const proc = document.querySelector<HTMLElement>('[data-process]');
  if (proc) {
    gsap.to('[data-process-progress]', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: proc, start: 'top 65%', end: 'bottom 70%', scrub: true },
    });
    proc.querySelectorAll<HTMLElement>('[data-step]').forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 68%',
        onEnter: () => step.classList.add('is-active'),
        onLeaveBack: () => step.classList.remove('is-active'),
      });
    });
  }

  // 7. The "two strands become one" drawing in the studio section
  document.querySelectorAll<SVGSVGElement>('[data-draw]').forEach((svg) => {
    svg.querySelectorAll('path').forEach((p, i) => {
      const len = p.getTotalLength();
      gsap.fromTo(
        p,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          duration: i < 2 ? 1.2 : 0.8,
          delay: i < 2 ? 0 : 1,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: svg, start: 'top 85%', once: true },
        },
      );
    });
  });

  // 8. Footer wordmark wipes up as you reach the end
  const word = document.querySelector<HTMLElement>('[data-footer-word]');
  if (word) {
    gsap.fromTo(
      word,
      { clipPath: 'inset(0% 0% 100% 0%)', yPercent: 25 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        yPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: word, start: 'top bottom', end: 'bottom bottom', scrub: true },
      },
    );
  }

  // 9. Strands merge sooner as you scroll; the home hero's copy drifts up slightly
  for (const { flow, el } of flows) {
    const section = el.closest('section');
    if (!section) continue;
    const isHero = el.dataset.flow === 'hero';
    ScrollTrigger.create({
      trigger: section,
      start: isHero ? 'top top' : 'top bottom',
      end: isHero ? 'bottom top' : 'bottom bottom',
      onUpdate: (s) => flow.setProgress(s.progress),
    });
  }
  if (document.querySelector('.hero__inner')) {
    gsap.to('.hero__inner', {
      y: -80,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }
}

function enable() {
  motionOn = true;
  root.classList.remove('no-motion');
  void startLenis();
  ctx = gsap.context(() => build());
  // The strands start moving once the browser is idle, after the first screen has settled
  whenIdle(() => motionOn && flows.forEach(({ flow }) => flow.start()));
  ScrollTrigger.refresh();
}

function disable() {
  motionOn = false;
  root.classList.add('no-motion');
  ctx?.revert();
  ctx = null;
  stopLenis();
  flows.forEach(({ flow }) => flow.stop());
  ScrollTrigger.refresh();
}

function syncToggle() {
  const btn = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(!motionOn));
  const label = btn.querySelector('.motion-toggle__label');
  if (label) label.textContent = motionOn ? 'Pause motion' : 'Play motion';
  btn.setAttribute('aria-label', motionOn ? 'Pause animations' : 'Play animations');
}

export async function initMotion() {
  window.__tfReady = true;
  createFlows();

  document.querySelector('[data-motion-toggle]')?.addEventListener('click', () => {
    const next = !motionOn;
    try {
      localStorage.setItem('tf-motion', next ? 'on' : 'off');
    } catch {}
    next ? enable() : disable();
    syncToggle();
  });

  // Follow the OS "reduce motion" setting unless the visitor chose for themselves
  reduceMQ.addEventListener('change', () => {
    if (storedPref()) return;
    reduceMQ.matches ? disable() : enable();
    syncToggle();
  });

  // Freeze smooth scrolling while the mobile menu is open
  window.addEventListener('tf:menu', (e) => {
    (e as CustomEvent<boolean>).detail ? lenis?.stop() : lenis?.start();
  });

  const pref = storedPref();
  // If the script arrived so late that the page was already shown still, keep it still
  // (unless the visitor turned motion on themselves): animating content they're reading would be jarring.
  const wantMotion = pref ? pref === 'on' : !reduceMQ.matches && !window.__tfLate;
  if (wantMotion) {
    // Split headings only after fonts load, so line breaks are measured correctly
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
    enable();
  } else {
    disable();
  }
  syncToggle();
}
