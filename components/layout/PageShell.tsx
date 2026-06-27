'use client';

import type { ReactNode } from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { DotHills } from '@/components/background/DotHills';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';

/**
 * Coquille des sous-pages (Galerie / À propos / Contact) : root + DotHills +
 * nav fixed + contenu + footer. Le contenu (<main>, et un éventuel volet)
 * est fourni en children.
 */
export function PageShell({ children }: { children: ReactNode }) {
  const { dark } = useTheme();
  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--hs-bg)',
        color: 'var(--hs-fg)',
        transition: 'background .7s ease, color .7s ease',
        overflowX: 'hidden',
      }}
    >
      <DotHills dark={dark} />
      <Nav variant="sub" />
      {children}
      <Footer />
    </div>
  );
}
