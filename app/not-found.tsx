import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <main
        className="page-main"
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          width: '100%',
          maxWidth: 1080,
          margin: '0 auto',
          padding: '104px 40px 100px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.3em', opacity: 0.5, marginBottom: 18 }}>
          Erreur 404
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontWeight: 700,
            fontSize: 'clamp(44px, 7vw, 82px)',
            lineHeight: 1.02,
            marginBottom: 22,
          }}
        >
          Page introuvable
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: 24,
            opacity: 0.75,
            marginBottom: 38,
          }}
        >
          Cette page s&apos;est dissoute entre les points.
        </p>
        <Link
          href="/"
          className="hs-pill-fill"
          style={{
            display: 'inline-block',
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
          Retour à l&apos;accueil
        </Link>
      </main>
    </PageShell>
  );
}
