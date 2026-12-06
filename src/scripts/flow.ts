/**
 * Twinflow's signature visual: two bundles of strands (lime + violet) that start apart,
 * meet, and braid into a single flow. Drawn on a 2D canvas, so it's light enough for phones.
 */
export interface FlowOptions {
  /** strands per bundle */
  strands?: number;
  /** x position (0–1) where the bundles meet, at scroll progress 0 */
  merge?: number;
  /** x position (0–1) where the bundles meet, at scroll progress 1 */
  mergeEnd?: number;
  /** vertical distance of each bundle from the centre, as a fraction of height */
  spread?: number;
  /** vertical centre, as a fraction of height */
  center?: number;
  /** overall opacity multiplier */
  intensity?: number;
  /** frames per second to draw at (phones use 30) */
  fps?: number;
}

const COLORS: [number, number, number][] = [
  [200, 245, 90], // lime
  [165, 148, 255], // violet
];

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export class Flow {
  private ctx: CanvasRenderingContext2D;
  private opts: Required<FlowOptions>;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private time = 0;
  private last = 0;
  private raf = 0;
  private running = false;
  private visible = true;
  private progress = 0;
  private pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  private ro: ResizeObserver;
  private io: IntersectionObserver;

  constructor(
    private canvas: HTMLCanvasElement,
    options: FlowOptions = {},
  ) {
    this.ctx = canvas.getContext('2d')!;
    this.opts = {
      strands: 14,
      merge: 0.7,
      mergeEnd: 0.35,
      spread: 0.26,
      center: 0.55,
      intensity: 1,
      fps: 60,
      ...options,
    };
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible && this.running) this.loop();
    });
    this.io.observe(canvas);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibility);
    this.resize();
  }

  private onPointer = (e: PointerEvent) => {
    const r = this.canvas.getBoundingClientRect();
    this.pointer.tx = e.clientX - r.left;
    this.pointer.ty = e.clientY - r.top;
  };

  private onVisibility = () => {
    if (!document.hidden && this.running) this.loop();
  };

  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.round(r.width * this.dpr);
    this.canvas.height = Math.round(r.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.draw();
  }

  setProgress(p: number) {
    this.progress = p;
    if (!this.running) this.draw();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.loop();
  }

  /** Stop animating and leave a still frame on screen. */
  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.pointer.x = this.pointer.y = -9999;
    this.draw();
  }

  private loop = () => {
    cancelAnimationFrame(this.raf);
    if (!this.running || !this.visible || document.hidden) return;
    const now = performance.now();
    // Skip screen refreshes to hold the target frame rate (60 fps draws every frame)
    if (this.opts.fps < 60 && now - this.last < 1000 / this.opts.fps - 2) {
      this.raf = requestAnimationFrame(this.loop);
      return;
    }
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.time += dt;
    // ease the pointer so strands glide away instead of snapping
    this.pointer.x = lerp(this.pointer.x === -9999 ? this.pointer.tx : this.pointer.x, this.pointer.tx, 0.12);
    this.pointer.y = lerp(this.pointer.y === -9999 ? this.pointer.ty : this.pointer.y, this.pointer.ty, 0.12);
    this.draw();
    this.raf = requestAnimationFrame(this.loop);
  };

  private draw() {
    const { ctx, w, h, opts } = this;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1;

    const t = this.time;
    const n = opts.strands;
    const segs = Math.max(40, Math.round(w / 16));
    const mid = h * opts.center;
    const merge = lerp(opts.merge, opts.mergeEnd, this.progress);
    const R = Math.min(w, h) * 0.22;
    const R2 = R * R;
    const usePointer = this.running && this.pointer.x > -9000;

    for (let b = 0; b < 2; b++) {
      const dir = b === 0 ? -1 : 1;
      const [cr, cg, cb] = COLORS[b];
      for (let i = 0; i < n; i++) {
        const k = n === 1 ? 0 : i / (n - 1) - 0.5; // -0.5 … 0.5 across the bundle
        const edge = 1 - Math.abs(k) * 2; // 1 in the middle of a bundle, 0 at its edges
        const alpha = (0.08 + 0.5 * Math.pow(edge, 1.6)) * opts.intensity;
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let s = 0; s <= segs; s++) {
          const u = s / segs;
          const x = u * w;
          const sep = 1 - smoothstep(merge - 0.38, merge, u); // 1 = apart, 0 = merged
          const braid = Math.sin(u * 10 - t * 0.7 + b * Math.PI) * h * 0.04 * (1 - sep);
          const cy = mid + dir * sep * h * opts.spread + braid;
          const width = h * (0.1 * sep + 0.04);
          const wave = Math.sin(u * 6.5 + t * 0.9 + i * 0.42 + b * 1.7) * h * 0.016 * (0.6 + sep);
          let y = cy + k * width + wave;
          if (usePointer) {
            const dx = x - this.pointer.x;
            const dy = y - this.pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2) {
              const f = 1 - d2 / R2;
              y += Math.sign(dy || 1) * f * f * R * 0.35;
            }
          }
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  destroy() {
    this.stop();
    this.ro.disconnect();
    this.io.disconnect();
    window.removeEventListener('pointermove', this.onPointer);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
