// Données de la galerie — œuvres réelles (pointillé « Illusion Seed »).
// Images importées statiquement depuis assets/images (servies par next/image).

import type { StaticImageData } from 'next/image';
import femme from '@/assets/images/Femme.webp';
import fraise from '@/assets/images/Fraise.webp';
import elephant from '@/assets/images/Elephant.png';
import dodge from '@/assets/images/Dodge.webp';
import toad from '@/assets/images/Toad.webp';

export type Category = 'Portraits' | 'Nature' | 'Animaux' | 'Commandes';

export interface Work {
  slot: string;
  title: string;
  medium: string;
  cat: Category;
  desc: string;
  src: StaticImageData;
  alt: string;
}

export const FILTERS = ['Tout', 'Portraits', 'Nature', 'Animaux', 'Commandes'] as const;
export type Filter = (typeof FILTERS)[number];

export const WORKS: readonly Work[] = [
  {
    slot: 'gal-1',
    title: 'Regard',
    medium: 'Encre · pointillé',
    cat: 'Portraits',
    desc: 'Un portrait au regard suspendu, modelé point par point — la lumière naît de la seule densité de l’encre.',
    src: femme,
    alt: 'Portrait au pointillé d’une femme, le regard tourné vers le haut.',
  },
  {
    slot: 'gal-2',
    title: 'Fraise',
    medium: 'Encre · pointillé',
    cat: 'Nature',
    desc: 'Nature morte délicate : une fraise et sa fleur, rendues en pointillé fin du plein soleil jusqu’à l’ombre.',
    src: fraise,
    alt: 'Nature morte au pointillé : une fraise et une fleur.',
  },
  {
    slot: 'gal-3',
    title: 'L’éléphant',
    medium: 'Encre · pointillé',
    cat: 'Animaux',
    desc: 'Étude animalière : chaque ride du cuir est construite par variation de densité, sans aucun trait.',
    src: elephant,
    alt: 'Portrait au pointillé de la tête d’un éléphant et de ses défenses.',
  },
  {
    slot: 'gal-4',
    title: 'Challenger',
    medium: 'Commande · pointillé',
    cat: 'Commandes',
    desc: 'Commande : portrait d’une muscle car, calandre et reflets posés au pointillé jusque dans le fondu du bitume.',
    src: dodge,
    alt: 'Dessin au pointillé de la face avant d’une Dodge Challenger.',
  },
  {
    slot: 'gal-5',
    title: 'Toad',
    medium: 'Commande · pointillé',
    cat: 'Commandes',
    desc: 'Clin d’œil pop : un personnage à lunettes noires, entièrement construit au pointillé.',
    src: toad,
    alt: 'Dessin au pointillé d’un personnage coiffé d’un champignon et portant des lunettes de soleil.',
  },
];

export const themeHint = (dark: boolean): string =>
  dark
    ? "Vous êtes en thème sombre : les œuvres sont à l'encre blanche sur fond noir. Repassez en clair pour les voir à l'encre noire sur fond blanc."
    : "Astuce : passez en thème sombre pour découvrir les œuvres à l'encre blanche sur fond noir.";
