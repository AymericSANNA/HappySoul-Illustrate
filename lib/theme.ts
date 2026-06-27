// Couleurs exactes de la maquette (README — Design tokens).
// Source de vérité unique pour tout le site.

export interface ThemePalette {
  bg: string;
  fg: string;
  /** Collines — avant (front / `hf`) */
  hf: string;
  /** Collines — milieu (mid / `hm`) */
  hm: string;
  /** Collines — arrière (back / `hb`) */
  hb: string;
}

export const LIGHT: ThemePalette = {
  bg: '#f4f3ef',
  fg: '#16150e',
  hf: '#d0cec6',
  hm: '#b6b4ab',
  hb: '#9b998f',
};

export const DARK: ThemePalette = {
  bg: '#0a0a0b',
  fg: '#ecebe7',
  hf: '#4f4f58',
  hm: '#313137',
  hb: '#1f1f24',
};

export const palette = (dark: boolean): ThemePalette => (dark ? DARK : LIGHT);

/** Rouge erreur formulaire (identique clair/sombre). */
export const ERROR_RED = '#c0563f';

export const STORAGE_THEME = 'hs-theme';
export const STORAGE_TRAIL = 'hs-trail';
