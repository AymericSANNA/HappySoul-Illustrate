// Les 3 icônes de la nav — SVG inline repris à l'identique de la maquette.

export function ThemeIcon() {
  // Cercle moitié plein (gradient currentColor / transparent).
  return (
    <span
      style={{
        width: 15,
        height: 15,
        borderRadius: '50%',
        border: '1px solid currentColor',
        background: 'linear-gradient(90deg,currentColor 0 50%,transparent 50% 100%)',
      }}
    />
  );
}

export function TrailIcon() {
  // 3 points en diagonale.
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
      <circle cx="4" cy="13.5" r="1.5" />
      <circle cx="9" cy="9" r="1.5" />
      <circle cx="14" cy="4.5" r="1.5" />
    </svg>
  );
}

export function BurgerIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <line x1="1" y1="1.5" x2="19" y2="1.5" />
      <line x1="1" y1="7" x2="19" y2="7" />
      <line x1="1" y1="12.5" x2="19" y2="12.5" />
    </svg>
  );
}
