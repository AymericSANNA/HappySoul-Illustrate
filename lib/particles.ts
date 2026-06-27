// Moteur du titre en particules + traînée au curseur.
// Port fidèle de la logique de « HappySoul Illustrate.dc.html » (physique,
// échantillonnage, apparition, dessin). Pilotée par le composant React TitleCanvas.

import { FAMILIES } from './fonts';
import type { TitleConfig } from './titleConfig';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  s: number;
  al: number;
  ph: number;
  ph2: number;
  amp: number;
  spd: number;
  // état d'apparition
  x0?: number;
  y0?: number;
  delay?: number;
  fade?: number;
  reveal?: number;
}

interface TrailPoint {
  x: number;
  y: number;
  born: number;
  s: number;
}

interface FontSpec {
  big: string;
  small: string;
  bigGap: string;
  smallGap: string;
}

const TAU = Math.PI * 2;

export class TitleEngine {
  private canvas: HTMLCanvasElement;
  private trailCanvas: HTMLCanvasElement;
  private cfg: TitleConfig;
  private dark: boolean;
  private reduced: boolean;

  private ctx: CanvasRenderingContext2D | null = null;
  private trailCtx: CanvasRenderingContext2D | null = null;

  private w = 1;
  private h = 1;
  private mouse = { x: -9999, y: -9999 };
  private particles: Particle[] = [];
  private trail: TrailPoint[] = [];
  private lastTrail = 0;
  private trailOn: boolean;

  private raf = 0;
  private running = false;
  private disposed = false;
  private fontsLoaded = false;
  private resizeTimer: ReturnType<typeof setTimeout> | null = null;

  private entranceStart = 0;
  private entranceEnd = 0;

  constructor(
    canvas: HTMLCanvasElement,
    trailCanvas: HTMLCanvasElement,
    cfg: TitleConfig,
    dark: boolean,
    trailOn: boolean,
    reduced: boolean,
  ) {
    this.canvas = canvas;
    this.trailCanvas = trailCanvas;
    this.cfg = cfg;
    this.dark = dark;
    this.trailOn = trailOn;
    this.reduced = reduced;
  }

  // ── cycle de vie ──────────────────────────────────────────────────────────

  async start(): Promise<void> {
    if (!this.fontsLoaded) {
      await this.loadFonts();
      this.fontsLoaded = true;
    }
    if (this.disposed) return;
    this.setup(true);
    if (this.reduced) {
      this.renderStatic();
      return;
    }
    if (!this.running) {
      this.running = true;
      this.raf = requestAnimationFrame(this.loop);
    }
  }

  stop(): void {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.running = false;
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
  }

  setDark(dark: boolean): void {
    this.dark = dark;
    if (this.reduced) this.renderStatic();
  }

  setTrailOn(on: boolean): void {
    this.trailOn = on;
    if (!on) this.trail.length = 0;
  }

  onResize = (): void => {
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      if (this.fontsLoaded) {
        this.setup(false);
        if (this.reduced) this.renderStatic();
      }
    }, 160);
  };

  /** clientX/clientY (coordonnées fenêtre). */
  onPointerMove = (clientX: number, clientY: number): void => {
    const r = this.canvas.getBoundingClientRect();
    this.mouse.x = clientX - r.left;
    this.mouse.y = clientY - r.top;
    this.spawnTrail(clientX, clientY);
  };

  // ── polices ───────────────────────────────────────────────────────────────

  private async loadFonts(): Promise<void> {
    const list = [
      `700 120px ${FAMILIES.playfair}`,
      `italic 500 60px ${FAMILIES.cormorant}`,
      `700 120px ${FAMILIES.dancing}`,
      `120px ${FAMILIES.anton}`,
      `600 60px ${FAMILIES.archivo}`,
    ];
    try {
      await Promise.all(list.map((f) => document.fonts.load(f)));
    } catch {
      /* noop */
    }
    try {
      await document.fonts.ready;
    } catch {
      /* noop */
    }
  }

  private fontFor(big: number, small: number): FontSpec {
    const f = this.cfg.titleFont;
    if (f === 'Script')
      return {
        big: `700 ${big}px ${FAMILIES.dancing}`,
        small: `italic 500 ${small}px ${FAMILIES.cormorant}`,
        bigGap: '0em',
        smallGap: '0.18em',
      };
    if (f === 'Sans')
      return {
        big: `400 ${big}px ${FAMILIES.anton}`,
        small: `600 ${small}px ${FAMILIES.archivo}`,
        bigGap: '0.01em',
        smallGap: '0.42em',
      };
    return {
      big: `700 ${big}px ${FAMILIES.playfair}`,
      small: `italic 500 ${small}px ${FAMILIES.cormorant}`,
      bigGap: '-0.01em',
      smallGap: '0.4em',
    };
  }

  // ── mise en place ─────────────────────────────────────────────────────────

  private setup(replay: boolean): void {
    const canvas = this.canvas;
    const host = canvas.parentElement;
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    canvas.width = Math.floor(this.w * dpr);
    canvas.height = Math.floor(this.h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx = ctx;

    const tc = this.trailCanvas;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    tc.width = Math.floor(vw * dpr);
    tc.height = Math.floor(vh * dpr);
    tc.style.width = vw + 'px';
    tc.style.height = vh + 'px';
    const tctx = tc.getContext('2d');
    if (tctx) {
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.trailCtx = tctx;
    }

    this.buildParticles(replay);
  }

  private sampleTargets(data: Uint8ClampedArray, w: number, h: number, step: number): number[] {
    const layout = this.cfg.dotLayout;
    const ink = (x: number, y: number): boolean => {
      x |= 0;
      y |= 0;
      if (x < 0 || y < 0 || x >= w || y >= h) return false;
      return data[(y * w + x) * 4 + 3] > 130;
    };
    const t: number[] = [];
    const jit = step * 1.5;
    const rj = (): number => (Math.random() - 0.5) * step;
    if (layout === 'Trame') {
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (ink(x, y)) t.push(x, y);
    } else if (layout === 'Dispersé') {
      let n = 0;
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (ink(x, y)) n++;
      let tries = 0;
      const max = n * 50;
      while (t.length / 2 < n && tries < max) {
        const rx = Math.random() * w;
        const ry = Math.random() * h;
        if (ink(rx, ry)) t.push(rx, ry);
        tries++;
      }
    } else if (layout === 'Contour') {
      for (let y = 0; y < h; y += step)
        for (let x = 0; x < w; x += step) {
          if (!ink(x, y)) continue;
          const edge = !ink(x - step, y) || !ink(x + step, y) || !ink(x, y - step) || !ink(x, y + step);
          if (edge) {
            t.push(x + rj(), y + rj());
            t.push(x + rj(), y + rj());
          } else if (Math.random() < 0.3) {
            t.push(x + (Math.random() - 0.5) * jit, y + (Math.random() - 0.5) * jit);
          }
        }
    } else {
      // Grille
      for (let y = 0; y < h; y += step)
        for (let x = 0; x < w; x += step)
          if (ink(x, y)) t.push(x + (Math.random() - 0.5) * jit, y + (Math.random() - 0.5) * jit);
    }
    return t;
  }

  private buildParticles(replay: boolean): void {
    const w = this.w;
    const h = this.h;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const o = off.getContext('2d');
    if (!o) return;
    o.clearRect(0, 0, w, h);
    o.fillStyle = '#fff';
    o.textAlign = 'center';
    o.textBaseline = 'middle';

    const big = Math.min(w * 0.115, h * 0.24, 178);
    const small = big * 0.3;
    const fonts = this.fontFor(big, small);
    const cx = w / 2;
    const cy = h * 0.4;

    const oAny = o as CanvasRenderingContext2D & { letterSpacing?: string };
    o.font = fonts.big;
    if ('letterSpacing' in o) oAny.letterSpacing = fonts.bigGap;
    o.fillText('HappySoul', cx, cy);

    o.font = fonts.small;
    if ('letterSpacing' in o) oAny.letterSpacing = fonts.smallGap;
    o.fillText('I L L U S T R A T E', cx, cy + big * 0.62);
    if ('letterSpacing' in o) oAny.letterSpacing = '0em';

    const data = o.getImageData(0, 0, w, h).data;
    const step = Math.max(2, Math.round(this.cfg.density || 3));
    const targets = this.sampleTargets(data, w, h, step);

    const old = this.particles || [];
    const ps: Particle[] = [];
    const n = targets.length / 2;
    for (let i = 0; i < n; i++) {
      const tx = targets[i * 2];
      const ty = targets[i * 2 + 1];
      let p = old[i];
      if (!p) {
        p = {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: 0,
          vy: 0,
          tx: 0,
          ty: 0,
          s: 0.75 + Math.random() * 1.5,
          al: 0.4 + Math.random() * 0.6,
          ph: Math.random() * 6.283,
          ph2: Math.random() * 6.283,
          amp: 0.6 + Math.random() * 1.4,
          spd: 0.5 + Math.random() * 0.9,
        };
      }
      p.tx = tx;
      p.ty = ty;
      ps.push(p);
    }
    this.particles = ps;
    if (replay) {
      this.applyEntrance(ps);
      this.entranceStart = performance.now();
    } else {
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (p.reveal === undefined) {
          p.x0 = p.x;
          p.y0 = p.y;
          p.delay = 0;
          p.fade = 1;
        }
        p.reveal = 1;
      }
      this.entranceStart = performance.now() - 100000;
    }
  }

  private applyEntrance(ps: Particle[]): void {
    const mode = this.cfg.entrance;
    const w = this.w;
    const h = this.h;
    const cx = w / 2;
    const cy = h * 0.4;
    const speed = this.cfg.entranceSpeed || 5;
    const dur = 4000 / Math.max(1, speed);
    this.entranceEnd = dur + 800;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      if (mode === 'Chute') {
        p.x0 = p.tx + (Math.random() - 0.5) * 26;
        p.y0 = -(Math.random() * h * 0.7) - 20;
        p.delay = Math.random() * dur;
        p.fade = 1;
      } else if (mode === 'Montée') {
        p.x0 = p.tx + (Math.random() - 0.5) * 26;
        p.y0 = h + Math.random() * h * 0.7 + 20;
        p.delay = Math.random() * dur;
        p.fade = 1;
      } else if (mode === 'Spirale') {
        const a = Math.random() * TAU;
        const rad = Math.max(w, h) * 0.6;
        p.x0 = cx + Math.cos(a) * rad;
        p.y0 = cy + Math.sin(a) * rad;
        p.delay = ((Math.atan2(p.ty - cy, p.tx - cx) + Math.PI) / TAU) * dur + Math.random() * (dur * 0.12);
        p.fade = 1;
      } else if (mode === 'Stylo') {
        p.x0 = p.tx;
        p.y0 = p.ty;
        p.delay = Math.random() * dur;
        p.fade = 150;
      } else if (mode === 'Fondu') {
        p.x0 = p.tx;
        p.y0 = p.ty;
        p.delay = Math.random() * dur;
        p.fade = 600;
      } else {
        // Convergence
        p.x0 = Math.random() * w;
        p.y0 = Math.random() * h;
        p.delay = Math.random() * (dur * 0.6);
        p.fade = 1;
      }
      p.x = p.x0;
      p.y = p.y0;
      p.vx = 0;
      p.vy = 0;
      p.reveal = 0;
    }
  }

  /** Replay de l'apparition (changement entrance/entranceSpeed). */
  replayEntrance(): void {
    if (!this.particles.length) return;
    this.applyEntrance(this.particles);
    this.entranceStart = performance.now();
  }

  // ── traînée ───────────────────────────────────────────────────────────────

  private spawnTrail(cx: number, cy: number): void {
    if (!this.trailOn || this.reduced) return;
    const now = performance.now();
    const rate = this.cfg.trailRate || 12;
    if (now - this.lastTrail < 1000 / rate) return;
    this.lastTrail = now;
    const size = this.cfg.trailSize || 3;
    this.trail.push({
      x: cx + (Math.random() - 0.5) * 4,
      y: cy + (Math.random() - 0.5) * 4,
      born: now,
      s: size * (0.7 + Math.random() * 0.6),
    });
    if (this.trail.length > 2500) this.trail.shift();
  }

  private drawTrail(now: number): void {
    const tctx = this.trailCtx;
    if (!tctx) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    tctx.clearRect(0, 0, vw, vh);
    const tr = this.trail;
    if (!tr.length) return;
    const life = (this.cfg.trailLife || 5) * 1000;
    tctx.fillStyle = this.dark ? '#ecebe7' : '#16150e';
    for (let i = tr.length - 1; i >= 0; i--) {
      const p = tr[i];
      const age = now - p.born;
      if (age >= life) {
        tr.splice(i, 1);
        continue;
      }
      const k = age / life;
      tctx.globalAlpha = Math.min(1, 2 * (1 - k));
      tctx.beginPath();
      tctx.arc(p.x, p.y, p.s, 0, TAU);
      tctx.fill();
    }
    tctx.globalAlpha = 1;
  }

  // ── dessin ────────────────────────────────────────────────────────────────

  private radOf(p: Particle): number {
    const style = this.cfg.dotStyle;
    return style === 'Varié' ? p.s * 0.95 : style === 'Encre' ? p.s * 0.62 : 0.95 + p.s * 0.18;
  }

  /** Rendu statique (prefers-reduced-motion) : points posés sur leur cible, sans boucle. */
  private renderStatic(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = this.w;
    const h = this.h;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = this.dark ? '#ecebe7' : '#16150e';
    const style = this.cfg.dotStyle;
    const ps = this.particles;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      ctx.globalAlpha = style === 'Encre' ? p.al : 1;
      if (style === 'Carré') {
        ctx.fillRect(p.tx, p.ty, p.s, p.s);
      } else {
        const r = this.radOf(p);
        ctx.beginPath();
        ctx.arc(p.tx, p.ty, r, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  private loop = (): void => {
    this.raf = requestAnimationFrame(this.loop);
    const now = performance.now();
    const t = now * 0.001;
    const ctx = this.ctx;
    if (!ctx) return;
    const w = this.w;
    const h = this.h;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = this.dark ? '#ecebe7' : '#16150e';
    const mx = this.mouse.x;
    const my = this.mouse.y;
    const R = this.cfg.repel || 95;
    const R2 = R * R;
    const fx = this.cfg.hoverEffect;
    const mode = this.cfg.entrance;
    const since = now - this.entranceStart;
    const alphaPhase = (mode === 'Fondu' || mode === 'Stylo') && since < (this.entranceEnd || 1900);
    const ps = this.particles;

    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      if (since < (p.delay || 0)) {
        p.x = p.x0 ?? p.x;
        p.y = p.y0 ?? p.y;
        p.reveal = 0;
        continue;
      }
      const fade = p.fade ?? 1;
      p.reveal = fade > 1 ? Math.min(1, (since - (p.delay || 0)) / fade) : 1;
      const dx = p.x - mx;
      const dy = p.y - my;
      const d2 = dx * dx + dy * dy;
      if (d2 < R2 && fx !== 'Aucun') {
        const d = Math.sqrt(d2) || 1;
        const f = (R - d) / R;
        const ux = dx / d;
        const uy = dy / d;
        if (fx === 'Repousser') {
          p.vx += ux * f * 5.5;
          p.vy += uy * f * 5.5;
        } else if (fx === 'Attirer') {
          p.vx -= ux * f * 4.2;
          p.vy -= uy * f * 4.2;
        } else if (fx === 'Tourbillon') {
          p.vx += -uy * f * 5.5 + ux * f * 1.2;
          p.vy += ux * f * 5.5 + uy * f * 1.2;
        } else if (fx === 'Dispersion') {
          p.vx += ux * f * 9 + (Math.random() - 0.5) * f * 7;
          p.vy += uy * f * 9 + (Math.random() - 0.5) * f * 7;
        }
      }
      const ox = Math.sin(t * p.spd + p.ph) * p.amp;
      const oy = Math.cos(t * p.spd * 0.85 + p.ph2) * p.amp;
      p.vx += (p.tx + ox - p.x) * 0.022;
      p.vy += (p.ty + oy - p.y) * 0.022;
      p.vx *= 0.84;
      p.vy *= 0.84;
      p.x += p.vx;
      p.y += p.vy;
    }

    const style = this.cfg.dotStyle;
    if (style === 'Encre' || alphaPhase) {
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if ((p.reveal ?? 0) <= 0) continue;
        ctx.globalAlpha = (style === 'Encre' ? p.al : 1) * (p.reveal ?? 1);
        if (style === 'Carré') {
          ctx.fillRect(p.x, p.y, p.s, p.s);
        } else {
          const r = this.radOf(p);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    } else if (style === 'Carré') {
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if ((p.reveal ?? 0) <= 0) continue;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
    } else {
      ctx.beginPath();
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if ((p.reveal ?? 0) <= 0) continue;
        const r = this.radOf(p);
        ctx.moveTo(p.x + r, p.y);
        ctx.arc(p.x, p.y, r, 0, TAU);
      }
      ctx.fill();
    }

    this.drawTrail(now);
  };
}
