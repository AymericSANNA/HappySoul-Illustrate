'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { palette } from '@/lib/theme';
import { BurgerIcon, ThemeIcon, TrailIcon } from '@/components/ui/icons';

interface NavProps {
  variant: 'home' | 'sub';
  /** Affiché uniquement sur l'accueil. */
  trailOn?: boolean;
  onToggleTrail?: () => void;
}

const LINKS = [
  { href: '/galerie', label: 'Galerie' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];

export function Nav({ variant, trailOn, onToggleTrail }: NavProps) {
  const { dark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const pal = palette(dark);
  const home = variant === 'home';
  const inactiveOpacity = home ? 0.65 : 0.6;

  const navStyle: React.CSSProperties = home
    ? {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 20,
        pointerEvents: 'none',
        padding: '28px 40px',
      }
    : {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 30,
        padding: '22px 40px',
        background: pal.bg,
        borderBottom: '1px solid',
        borderColor: 'color-mix(in srgb, currentColor 12%, transparent)',
      };

  const autoPE: React.CSSProperties = home ? { pointerEvents: 'auto' } : {};

  return (
    <nav
      className={`site-nav ${home ? 'nav-home' : 'nav-sub'}`}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...navStyle }}
    >
      <Link
        href="/"
        className="brand"
        style={{
          fontFamily: 'var(--font-playfair), serif',
          fontWeight: 700,
          fontSize: 21,
          letterSpacing: '0.02em',
          color: 'inherit',
          textDecoration: 'none',
          ...autoPE,
        }}
      >
        HappySoul
      </Link>

      <div
        className="nav-actions"
        style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 20, ...autoPE }}
      >
        <div
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: 34 }}
        >
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: 12,
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  color: 'inherit',
                  textDecoration: 'none',
                  opacity: active ? 1 : inactiveOpacity,
                  borderBottom: active ? '1px solid currentColor' : undefined,
                  paddingBottom: active ? 3 : undefined,
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        {home && (
          <button
            type="button"
            onClick={onToggleTrail}
            title={trailOn ? 'Désactiver les points au curseur' : 'Activer les points au curseur'}
            className="nav-toggle trail-btn"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid currentColor',
              background: trailOn ? pal.fg : 'transparent',
              color: trailOn ? pal.bg : 'inherit',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background .3s ease, color .3s ease',
            }}
          >
            <TrailIcon />
          </button>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          title="Changer de thème"
          className="nav-toggle"
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            border: '1px solid currentColor',
            background: 'transparent',
            color: 'inherit',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.85,
          }}
        >
          <ThemeIcon />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          title="Menu"
          className="nav-burger"
          style={{
            width: 38,
            height: 38,
            border: 'none',
            background: 'transparent',
            color: 'inherit',
            cursor: 'pointer',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.8,
          }}
        >
          <BurgerIcon />
        </button>
      </div>
    </nav>
  );
}
