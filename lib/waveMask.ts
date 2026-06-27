// Fond « collines de points » — masque SVG + constantes des 3 bandes.
// Repris à l'identique de DotHills.dc.html / HappySoul Illustrate.dc.html.

export interface HillDef {
  /** Période du motif en px (multiple de 6 → raccord sans couture). */
  P: number;
  base: number;
  a1: number;
  k1: number;
  a2: number;
  k2: number;
  ph: number;
  /** Vitesse de défilement latéral (px/s). */
  sx: number;
  /** Facteur de parallax vertical au scroll. */
  par: number;
}

// Ordre: front (zone 1), mid (zone 2), back (zone 3).
export const HILL_DEFS: readonly HillDef[] = [
  { P: 522, base: 54, a1: 9, k1: 1, a2: 5, k2: 2, ph: 0.6, sx: 17, par: 0.13 },
  { P: 678, base: 42, a1: 13, k1: 1, a2: 6, k2: 2, ph: 2.1, sx: 10, par: 0.08 },
  { P: 858, base: 30, a1: 16, k1: 1, a2: 7, k2: 3, ph: 4.0, sx: 5.5, par: 0.045 },
];

/** Hauteurs des bandes, dans le même ordre que HILL_DEFS (front/mid/back). */
export const HILL_HEIGHTS = ['21vh', '28vh', '36vh'] as const;

/**
 * Produit un `mask-image` data-URI : silhouette ondulée échantillonnée tous les 6px.
 *   y(x) = base − a1·sin(2π·k1·x/P) − a2·sin(2π·k2·x/P + ph)
 * Le path part de (0,y0), suit chaque (x,y(x)), puis L P,100 L 0,100 Z (remplit vers le bas).
 */
export function waveMask(
  P: number,
  base: number,
  a1: number,
  k1: number,
  a2: number,
  k2: number,
  ph: number,
): string {
  const TAU = Math.PI * 2;
  let d = '';
  for (let x = 0; x <= P; x += 6) {
    const y = base - a1 * Math.sin((TAU * k1 * x) / P) - a2 * Math.sin((TAU * k2 * x) / P + ph);
    d += (x === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(2) + ' ';
  }
  d += 'L' + P + ',100 L0,100 Z';
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='" +
    P +
    "' height='100' viewBox='0 0 " +
    P +
    " 100' preserveAspectRatio='none'><path d='" +
    d +
    "' fill='#000'/></svg>";
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
}
