import { ContactForm } from '@/components/contact/ContactForm';

const infoLabel: React.CSSProperties = {
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  opacity: 0.5,
  marginBottom: 7,
};
const infoLink: React.CSSProperties = {
  color: 'inherit',
  textDecoration: 'none',
  fontSize: 17,
  borderBottom: '1px solid color-mix(in srgb, currentColor 40%, transparent)',
  paddingBottom: 2,
};

export function Contact() {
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
          Contact
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontWeight: 700,
            fontSize: 'clamp(44px, 7vw, 82px)',
            lineHeight: 1.02,
          }}
        >
          Écrivons-
          <br />
          nous
        </h1>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 60,
          alignItems: 'start',
        }}
      >
        <aside>
          <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: 23, lineHeight: 1.45, marginBottom: 34 }}>
            Une commande, une question, une collaboration&nbsp;? Parlez-moi de votre projet — je réponds sous
            48&nbsp;heures.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <p style={infoLabel}>Email</p>
              <a href="mailto:bonjour@happysoul.art" style={infoLink}>
                bonjour@happysoul.art
              </a>
            </div>
            <div>
              <p style={infoLabel}>Instagram</p>
              <a href="https://www.instagram.com/happysoul.ink/" target="_blank" rel="noopener noreferrer" style={infoLink}>
                @happysoul.ink
              </a>
            </div>
            <div>
              <p style={infoLabel}>Atelier</p>
              <p style={{ fontSize: 17 }}>Lyon, France · sur rendez-vous</p>
            </div>
            <div>
              <p style={infoLabel}>Délais commande</p>
              <p style={{ fontSize: 17 }}>2 à 4 semaines selon le format</p>
            </div>
          </div>
        </aside>

        <div>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
