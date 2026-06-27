'use client';

import { useEffect, useRef } from 'react';
import { HILL_DEFS, HILL_HEIGHTS, waveMask } from '@/lib/waveMask';
import { palette } from '@/lib/theme';
import { useReducedMotion } from '@/lib/useReducedMotion';

const DOT_TEXTURE =
  'radial-gradient(circle, currentColor 1.5px, transparent 2.1px),radial-gradient(circle, currentColor 1.5px, transparent 2.1px)';

/**
 * Fond « collines de points » : 3 bandes fixées en bas, défilement latéral
 * infini + parallax vertical au scroll. Masque SVG ondulé par bande.
 * Port de DotHills.dc.html (mêmes constantes).
 */
export function DotHills({ dark }: { dark: boolean }) {
  // Index 0 = front (devant), 1 = mid, 2 = back (derrière). Cf. HILL_DEFS.
  const frontRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Construction des masques (une fois) + boucle d'animation / scroll.
  useEffect(() => {
    const els = [frontRef.current, midRef.current, backRef.current];
    HILL_DEFS.forEach((d, i) => {
      const el = els[i];
      if (!el) return;
      const url = waveMask(d.P, d.base, d.a1, d.k1, d.a2, d.k2, d.ph);
      el.style.webkitMaskImage = url;
      el.style.maskImage = url;
      el.style.webkitMaskRepeat = 'repeat-x';
      el.style.maskRepeat = 'repeat-x';
      el.style.webkitMaskSize = d.P + 'px 100%';
      el.style.maskSize = d.P + 'px 100%';
      el.style.webkitMaskPosition = '0px 100%';
      el.style.maskPosition = '0px 100%';
      el.style.visibility = 'visible';
    });

    if (reduced) return;

    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = performance.now() * 0.001;
      const sy = scrollY;
      HILL_DEFS.forEach((d, i) => {
        const el = els[i];
        if (!el) return;
        const off = (t * d.sx) % d.P;
        const py = sy * d.par;
        el.style.backgroundPosition =
          (-off).toFixed(1) + 'px ' + py.toFixed(1) + 'px, ' + (-off + 3).toFixed(1) + 'px ' + (py + 3).toFixed(1) + 'px';
        el.style.webkitMaskPosition = (-off).toFixed(1) + 'px 100%';
        el.style.maskPosition = (-off).toFixed(1) + 'px 100%';
      });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  // Recoloration au changement de thème.
  useEffect(() => {
    const pal = palette(dark);
    const cols = [pal.hf, pal.hm, pal.hb]; // front, mid, back
    const els = [frontRef.current, midRef.current, backRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.color = cols[i];
      el.style.backgroundColor = pal.bg;
    });
  }, [dark]);

  const band = (heightIdx: number): React.CSSProperties => ({
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: HILL_HEIGHTS[heightIdx],
    visibility: 'hidden',
    backgroundImage: DOT_TEXTURE,
    backgroundSize: '6px 6px, 6px 6px',
    backgroundPosition: '0 0, 3px 3px',
    opacity: 1,
  });

  return (
    <div
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}
    >
      {/* Ordre DOM : back (derrière) → mid → front (devant). */}
      <div ref={backRef} style={band(2)} />
      <div ref={midRef} style={band(1)} />
      <div ref={frontRef} style={band(0)} />
    </div>
  );
}
