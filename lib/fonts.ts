// Polices via next/font/google. Les variantes Dancing Script & Anton ne servent
// qu'aux options de titre « Script » / « Sans » (non utilisées par défaut), mais
// restent chargées pour permettre de les activer plus tard.
import { Playfair_Display, Cormorant_Garamond, Archivo, Dancing_Script, Anton } from 'next/font/google';

export const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '700', '900'],
  variable: '--font-playfair',
  display: 'swap',
});

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-archivo',
  display: 'swap',
});

export const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-dancing',
  display: 'swap',
});

export const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton',
  display: 'swap',
});

/** Classe à poser sur <body> : expose --font-playfair/-cormorant/-archivo/-dancing/-anton. */
export const fontVariables = [
  playfair.variable,
  cormorant.variable,
  archivo.variable,
  dancing.variable,
  anton.variable,
].join(' ');

/** Noms de familles réels générés par next/font, pour le rendu sur <canvas>. */
export const FAMILIES = {
  playfair: playfair.style.fontFamily,
  cormorant: cormorant.style.fontFamily,
  archivo: archivo.style.fontFamily,
  dancing: dancing.style.fontFamily,
  anton: anton.style.fontFamily,
} as const;
