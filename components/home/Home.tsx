'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { TitleEngine } from '@/lib/particles';
import { TITLE_CONFIG } from '@/lib/titleConfig';
import { STORAGE_TRAIL } from '@/lib/theme';
import { DotHills } from '@/components/background/DotHills';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { GalleryPreview, ArtistSection } from '@/components/home/Sections';

export function Home() {
  const { dark } = useTheme();
  const reduced = useReducedMotion();
  const [trailOn, setTrailOn] = useState(true);

  const titleRef = useRef<HTMLCanvasElement>(null);
  const trailRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<TitleEngine | null>(null);

  // Toujours la dernière valeur, pour (re)créer le moteur sans dépendre du closure.
  const darkRef = useRef(dark);
  darkRef.current = dark;
  const trailOnRef = useRef(trailOn);
  trailOnRef.current = trailOn;

  // Synchronise la traînée depuis localStorage (défaut on).
  useEffect(() => {
    try {
      setTrailOn(localStorage.getItem(STORAGE_TRAIL) !== '0');
    } catch {
      /* noop */
    }
  }, []);

  const toggleTrail = useCallback(() => {
    setTrailOn((t) => {
      const next = !t;
      try {
        localStorage.setItem(STORAGE_TRAIL, next ? '1' : '0');
      } catch {
        /* noop */
      }
      return next;
    });
  }, []);

  // Création / destruction du moteur (recréé si prefers-reduced-motion change).
  useEffect(() => {
    const c = titleRef.current;
    const tc = trailRef.current;
    if (!c || !tc) return;

    const engine = new TitleEngine(c, tc, TITLE_CONFIG, darkRef.current, trailOnRef.current, reduced);
    engineRef.current = engine;

    const onMove = (e: MouseEvent) => engine.onPointerMove(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) engine.onPointerMove(t.clientX, t.clientY);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('resize', engine.onResize);
    void engine.start();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('resize', engine.onResize);
      engine.stop();
      engineRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    engineRef.current?.setDark(dark);
  }, [dark]);

  useEffect(() => {
    engineRef.current?.setTrailOn(trailOn);
  }, [trailOn]);

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--hs-bg)',
        color: 'var(--hs-fg)',
        transition: 'background .7s ease, color .7s ease',
        overflowX: 'hidden',
      }}
    >
      <DotHills dark={dark} />

      <canvas
        ref={trailRef}
        style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 15 }}
      />

      <Nav variant="home" trailOn={trailOn} onToggleTrail={toggleTrail} />

      <section style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', zIndex: 1 }}>
        <canvas
          ref={titleRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', zIndex: 1 }}
        />

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '60%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            zIndex: 3,
            pointerEvents: 'none',
            width: '90%',
            maxWidth: 640,
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontStyle: 'italic',
              fontSize: 24,
              lineHeight: 1.3,
              opacity: 0.82,
            }}
          >
            Des milliers de points, une seule âme.
          </p>
          <p
            style={{
              marginTop: 10,
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.32em',
              opacity: 0.5,
            }}
          >
            Illustration au pointillé · fait main
          </p>
          <Link
            href="/galerie"
            className="hs-pill-swap"
            style={{
              pointerEvents: 'auto',
              display: 'inline-block',
              marginTop: 30,
              padding: '14px 34px',
              border: '1px solid currentColor',
              borderRadius: 40,
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            Découvrir la galerie
          </Link>
        </div>

        <div
          className="hs-cue"
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 34,
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            zIndex: 3,
            pointerEvents: 'none',
            opacity: 0.55,
          }}
        >
          <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.28em' }}>Défiler</span>
          <span
            style={{ width: 1, height: 46, background: 'currentColor', animation: 'hs-scroll 2.4s ease-in-out infinite' }}
          />
        </div>
      </section>

      <GalleryPreview />
      <ArtistSection />
      <Footer />
    </div>
  );
}
