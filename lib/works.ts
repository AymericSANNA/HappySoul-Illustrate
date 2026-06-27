// Données de la galerie — reprises de Galerie.dc.html (WORKS / FILTERS).

export type Category = 'Portraits' | 'Nature' | 'Animaux' | 'Commandes';

export interface Work {
  slot: string;
  title: string;
  medium: string;
  cat: Category;
  desc: string;
}

export const FILTERS = ['Tout', 'Portraits', 'Nature', 'Animaux', 'Commandes'] as const;
export type Filter = (typeof FILTERS)[number];

export const WORKS: readonly Work[] = [
  {
    slot: 'gal-1',
    title: 'Regard',
    medium: 'Encre · pointillé',
    cat: 'Portraits',
    desc: 'Un portrait au regard suspendu, construit point par point sur près de deux semaines de travail.',
  },
  {
    slot: 'gal-2',
    title: 'Forêt silencieuse',
    medium: 'Encre · A3',
    cat: 'Nature',
    desc: 'Une forêt brumeuse où seule la densité des points dessine la profondeur et la lumière du sous-bois.',
  },
  {
    slot: 'gal-3',
    title: 'Le renard',
    medium: 'Encre · pointillé',
    cat: 'Animaux',
    desc: 'Étude animalière : la fourrure est entièrement rendue par la variation de densité, sans aucun trait.',
  },
  {
    slot: 'gal-4',
    title: 'Plume',
    medium: 'Encre · A4',
    cat: 'Nature',
    desc: 'Une plume isolée — un exercice de légèreté, de transparence et de contraste.',
  },
  {
    slot: 'gal-5',
    title: 'Mémoire',
    medium: 'Encre · pointillé',
    cat: 'Portraits',
    desc: "Portrait de mémoire, aux traits adoucis par l'estompe progressive des points.",
  },
  {
    slot: 'gal-6',
    title: 'Le hibou',
    medium: 'Encre · A3',
    cat: 'Animaux',
    desc: 'Regard nocturne, plumage construit en trame serrée et contrastée.',
  },
  {
    slot: 'gal-7',
    title: 'Floraison',
    medium: 'Encre · pointillé',
    cat: 'Nature',
    desc: "Composition florale, du bouton dense jusqu'à la corolle aérée.",
  },
  {
    slot: 'gal-8',
    title: 'Sur mesure I',
    medium: 'Commande privée',
    cat: 'Commandes',
    desc: 'Commande privée — sujet confidentiel, grand format A2 réalisé à la main.',
  },
  {
    slot: 'gal-9',
    title: 'Mains',
    medium: 'Encre · pointillé',
    cat: 'Portraits',
    desc: 'Étude de mains : la peau y révèle le plus de nuances et de micro-textures.',
  },
];

export const themeHint = (dark: boolean): string =>
  dark
    ? "Vous êtes en thème sombre : les œuvres sont à l'encre blanche sur fond noir. Repassez en clair pour les voir à l'encre noire sur fond blanc."
    : "Astuce : passez en thème sombre pour découvrir les œuvres à l'encre blanche sur fond noir.";
