import Link from 'next/link';
import { ImageSlot } from '@/components/ui/ImageSlot';
import femme from '@/assets/images/Femme.webp';
import fraise from '@/assets/images/Fraise.webp';
import elephant from '@/assets/images/Elephant.png';

const eyebrow: React.CSSProperties = {
  fontSize: 12,
  textTransform: 'uppercase',
  letterSpacing: '0.28em',
  opacity: 0.5,
};

export function GalleryPreview() {
  return (
    <section
      id="galerie"
      className="sec-pad sec-galerie"
      style={{ position: 'relative', zIndex: 1, padding: '130px 40px 60px', maxWidth: 1240, margin: '0 auto' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          borderBottom: '1px solid',
          borderColor: 'color-mix(in srgb, currentColor 18%, transparent)',
          paddingBottom: 26,
          marginBottom: 48,
        }}
      >
        <div>
          <p style={{ ...eyebrow, marginBottom: 14 }}>Galerie</p>
          <h2
            style={{
              fontFamily: 'var(--font-playfair), serif',
              fontWeight: 700,
              fontSize: 'clamp(34px, 5vw, 56px)',
              lineHeight: 1,
            }}
          >
            Œuvres choisies
          </h2>
        </div>
        <Link
          href="/galerie"
          style={{
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'inherit',
            textDecoration: 'none',
            opacity: 0.7,
            borderBottom: '1px solid currentColor',
            paddingBottom: 4,
          }}
        >
          Voir toute la galerie →
        </Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 24 }}>
        <ImageSlot
          src={femme}
          alt="Portrait au pointillé d’une femme, le regard tourné vers le haut."
          aspectRatio="3 / 4"
          className="hs-art"
          sizes="(max-width: 700px) 90vw, 380px"
        />
        <ImageSlot
          src={fraise}
          alt="Nature morte au pointillé : une fraise et une fleur."
          aspectRatio="3 / 4"
          className="hs-art"
          sizes="(max-width: 700px) 90vw, 380px"
        />
        <ImageSlot
          src={elephant}
          alt="Portrait au pointillé de la tête d’un éléphant et de ses défenses."
          aspectRatio="3 / 4"
          className="hs-art"
          sizes="(max-width: 700px) 90vw, 380px"
        />
      </div>
    </section>
  );
}

export function ArtistSection() {
  return (
    <section
      id="apropos"
      className="sec-pad sec-about"
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '90px 40px 110px',
        maxWidth: 880,
        margin: '0 auto',
        textAlign: 'center',
      }}
    >
      <p style={{ ...eyebrow, marginBottom: 26 }}>L&apos;artiste</p>
      <p
        style={{
          fontFamily: 'var(--font-cormorant), serif',
          fontSize: 'clamp(24px, 3.4vw, 34px)',
          lineHeight: 1.45,
          fontWeight: 400,
        }}
      >
        Je crée des illustrations au pointillé, entièrement à la main. Chaque œuvre naît de milliers de points
        patiemment posés
        <br />…<br />
        jusqu&apos;à ce qu&apos;une âme émerge du papier.
      </p>
      <div
        id="contact"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          flexWrap: 'wrap',
          marginTop: 46,
        }}
      >
        <Link
          href="/a-propos"
          style={{
            padding: '14px 32px',
            border: '1px solid currentColor',
            borderRadius: 40,
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'inherit',
            textDecoration: 'none',
            opacity: 0.85,
          }}
        >
          En savoir plus
        </Link>
        <Link
          href="/contact"
          className="hs-pill-fill"
          style={{
            padding: '14px 34px',
            borderRadius: 40,
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            textDecoration: 'none',
            background: 'var(--hs-fg)',
            color: 'var(--hs-bg)',
          }}
        >
          Me contacter
        </Link>
      </div>
    </section>
  );
}
