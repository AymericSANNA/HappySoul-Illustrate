import Link from 'next/link';
import { ImageSlot } from '@/components/ui/ImageSlot';

const STEPS = [
  {
    n: '01',
    title: 'Esquisse',
    desc: "Un tracé léger pose les volumes et les zones d'ombre, sans aucune ligne définitive.",
  },
  {
    n: '02',
    title: 'Pointillé',
    desc: "Point après point, la densité construit les dégradés. Plus c'est sombre, plus les points se rapprochent.",
  },
  {
    n: '03',
    title: 'Finitions',
    desc: "Les contrastes sont affinés à la loupe, jusqu'au dernier point qui fait vibrer l'ensemble.",
  },
];

export function About() {
  return (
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
      }}
    >
      <header style={{ marginBottom: 60, maxWidth: 640 }}>
        <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.3em', opacity: 0.5, marginBottom: 18 }}>
          L&apos;artiste
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontWeight: 700,
            fontSize: 'clamp(44px, 7vw, 82px)',
            lineHeight: 1.02,
          }}
        >
          Derrière
          <br />
          les points
        </h1>
      </header>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 54,
          alignItems: 'start',
          marginBottom: 96,
        }}
      >
        <ImageSlot aspectRatio="4 / 5" placeholder="Portrait de l'artiste" sizes="(max-width: 700px) 90vw, 480px" />
        <div>
          <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: 27, lineHeight: 1.4, marginBottom: 24 }}>
            Je suis HappySoul, illustratrice au pointillé. Je travaille à l&apos;encre, un point à la fois, jusqu&apos;à
            ce qu&apos;une image émerge de la densité.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.8, opacity: 0.78, marginBottom: 18 }}>
            Le stippling est une technique de patience : pas de traits, pas d&apos;aplats — seulement des milliers de
            points dont l&apos;espacement crée l&apos;ombre, la lumière et la matière. Une seule pièce peut demander des
            dizaines d&apos;heures de travail.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.8, opacity: 0.78 }}>
            Portraits, nature, animaux ou commandes personnelles : chaque sujet devient une méditation. C&apos;est cette
            lenteur que je cherche à transmettre — quelque chose de fait main, de vivant, d&apos;imparfaitement humain.
          </p>
        </div>
      </section>

      <section style={{ marginBottom: 96 }}>
        <h2
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 40px)',
            marginBottom: 40,
          }}
        >
          La technique
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 36 }}>
          {STEPS.map((s) => (
            <div key={s.n}>
              <span style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 30, opacity: 0.35 }}>{s.n}</span>
              <h3 style={{ fontSize: 16, textTransform: 'uppercase', letterSpacing: '0.12em', margin: '12px 0 10px' }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, opacity: 0.72 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <blockquote style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 90px' }}>
        <p
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: 'clamp(26px, 3.6vw, 38px)',
            lineHeight: 1.4,
          }}
        >
          « Un point n&apos;est rien. Un million de points, c&apos;est une âme. »
        </p>
      </blockquote>

      <div style={{ textAlign: 'center' }}>
        <Link
          href="/contact"
          className="hs-pill-fill"
          style={{
            display: 'inline-block',
            padding: '15px 38px',
            borderRadius: 40,
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            textDecoration: 'none',
            background: 'var(--hs-fg)',
            color: 'var(--hs-bg)',
          }}
        >
          Travaillons ensemble
        </Link>
      </div>
    </main>
  );
}
