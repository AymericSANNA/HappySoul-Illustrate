import Link from 'next/link';
import type { Work } from '@/lib/works';
import { ImageSlot } from '@/components/ui/ImageSlot';

interface WorkDrawerProps {
  work: Work;
  onClose: () => void;
}

export function WorkDrawer({ work, onClose }: WorkDrawerProps) {
  return (
    <aside
      className="gal-drawer"
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: 'min(454px, 92vw)',
        zIndex: 40,
        overflowY: 'auto',
        background: 'var(--hs-bg)',
        borderLeft: '1px solid color-mix(in srgb, currentColor 14%, transparent)',
        boxShadow: '-24px 0 50px rgba(0,0,0,.14)',
        animation: 'drawerIn .5s cubic-bezier(.4,0,.2,1) both',
      }}
    >
      <div style={{ padding: '30px 34px 60px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}
        >
          <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.24em', opacity: 0.5 }}>
            {work.cat}
          </span>
          <button
            type="button"
            onClick={onClose}
            title="Fermer"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid currentColor',
              background: 'transparent',
              color: 'inherit',
              cursor: 'pointer',
              fontSize: 17,
              lineHeight: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.7,
            }}
          >
            ×
          </button>
        </div>

        <ImageSlot
          src={work.src}
          alt={work.alt}
          aspectRatio="4 / 5"
          placeholder={work.title}
          className="hs-art"
          sizes="(max-width: 780px) 100vw, 420px"
        />

        <h2
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontWeight: 700,
            fontSize: 30,
            lineHeight: 1.1,
            margin: '24px 0 6px',
          }}
        >
          {work.title}
        </h2>
        <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.18em', opacity: 0.55, marginBottom: 18 }}>
          {work.medium}
        </p>
        <p style={{ fontSize: 15, lineHeight: 1.75, opacity: 0.8 }}>{work.desc}</p>
        <Link
          href="/contact"
          style={{
            display: 'inline-block',
            marginTop: 28,
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'inherit',
            textDecoration: 'none',
            borderBottom: '1px solid currentColor',
            paddingBottom: 4,
            opacity: 0.8,
          }}
        >
          Commander une pièce →
        </Link>
      </div>
    </aside>
  );
}
