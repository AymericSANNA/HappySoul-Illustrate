export function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 1,
        borderTop: '1px solid',
        borderColor: 'color-mix(in srgb, currentColor 16%, transparent)',
        padding: '30px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 10,
        fontSize: 12,
        letterSpacing: '0.08em',
        opacity: 0.6,
      }}
    >
      <span style={{ fontFamily: 'var(--font-playfair), serif' }}>
        HappySoul Illustrate — Illustration au pointillé
      </span>
      <span>© 2026</span>
    </footer>
  );
}
