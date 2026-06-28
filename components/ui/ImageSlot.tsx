import Image, { type StaticImageData } from 'next/image';

interface ImageSlotProps {
  /** Source réelle ; si absente, un placeholder est affiché. */
  src?: string | StaticImageData;
  alt?: string;
  /** Légende du placeholder (état vide). */
  placeholder?: string;
  /** Ex. '3 / 4' (accueil) ou '4 / 5' (galerie, portrait). */
  aspectRatio?: string;
  radius?: number;
  /** Filtre CSS inline (ex. 'invert(1)'). Laisser vide pour piloter via className. */
  filter?: string;
  /** Classe sur le conteneur (ex. 'hs-art' pour le filtre noir & blanc). */
  className?: string;
  sizes?: string;
  /** Empêche les interactions (boutons d'œuvre). */
  noPointer?: boolean;
}

/**
 * Remplaçant de <image-slot> de la maquette : next/image en `fill`/cover quand
 * une image est fournie, sinon un emplacement neutre. Les œuvres sont en encre
 * noire sur fond clair ; l'inversion en thème sombre passe par `filter`.
 */
export function ImageSlot({
  src,
  alt = '',
  placeholder = 'Déposez une image',
  aspectRatio = '4 / 5',
  radius = 4,
  filter,
  className,
  sizes = '(max-width: 700px) 90vw, 300px',
  noPointer = false,
}: ImageSlotProps) {
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        borderRadius: radius,
        overflow: 'hidden',
        filter,
        pointerEvents: noPointer ? 'none' : undefined,
        background: 'color-mix(in srgb, currentColor 6%, transparent)',
      }}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: 'cover' }} />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: 16,
            border: '1px dashed color-mix(in srgb, currentColor 22%, transparent)',
            borderRadius: radius,
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            opacity: 0.4,
          }}
        >
          {placeholder}
        </div>
      )}
    </div>
  );
}
