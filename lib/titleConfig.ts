// Tweaks du titre en particules — figés sur les valeurs par défaut de la maquette.
// Pour exposer un panneau de réglages plus tard, remplacer cet objet par un state.

export type TitleFont = 'Serif' | 'Script' | 'Sans';
export type DotLayout = 'Grille' | 'Dispersé' | 'Trame' | 'Contour';
export type DotStyle = 'Rond' | 'Carré' | 'Varié' | 'Encre';
export type Entrance = 'Convergence' | 'Stylo' | 'Chute' | 'Montée' | 'Spirale' | 'Fondu';
export type HoverEffect = 'Repousser' | 'Attirer' | 'Tourbillon' | 'Dispersion' | 'Aucun';

export interface TitleConfig {
  titleFont: TitleFont;
  dotLayout: DotLayout;
  dotStyle: DotStyle;
  /** Pas d'échantillonnage en px (+ petit = + dense). */
  density: number;
  entrance: Entrance;
  entranceSpeed: number;
  hoverEffect: HoverEffect;
  /** Rayon d'action du curseur, en px. */
  repel: number;
  /** Taille des points de la traînée, en px. */
  trailSize: number;
  /** Fréquence d'émission de la traînée, en points/s. */
  trailRate: number;
  /** Durée de vie d'un point de traînée, en s. */
  trailLife: number;
}

// Valeurs par défaut telles que rendues par le prototype .dc.html.
// (trailSize/trailRate/trailLife = valeurs du prototype : 2 / 13 / 2.)
export const TITLE_CONFIG: TitleConfig = {
  titleFont: 'Serif',
  dotLayout: 'Contour',
  dotStyle: 'Encre',
  density: 2,
  entrance: 'Stylo',
  entranceSpeed: 1,
  hoverEffect: 'Tourbillon',
  repel: 200,
  trailSize: 2,
  trailRate: 13,
  trailLife: 2,
};
