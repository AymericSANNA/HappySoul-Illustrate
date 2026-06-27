'use client';

import { useState } from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { palette } from '@/lib/theme';
import { FILTERS, WORKS, themeHint, type Filter, type Work } from '@/lib/works';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { WorkDrawer } from '@/components/gallery/WorkDrawer';

export function Gallery() {
  const { dark } = useTheme();
  const pal = palette(dark);
  const [filter, setFilterState] = useState<Filter>('Tout');
  const [selected, setSelected] = useState<Work | null>(null);

  const artFilter = dark ? 'invert(1)' : 'none';

  const setFilter = (name: Filter) => {
    setFilterState(name);
    // Si l'œuvre sélectionnée n'appartient plus au filtre, ferme le volet.
    setSelected((s) => (s && s.cat !== name && name !== 'Tout' ? null : s));
  };

  return (
    <>
      <main
        className="page-main"
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          width: '100%',
          maxWidth: 1240,
          margin: '0 auto',
          padding: '104px 40px 90px',
        }}
      >
        <header style={{ textAlign: 'center', marginBottom: 44 }}>
          <p
            style={{
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.3em',
              opacity: 0.5,
              marginBottom: 18,
            }}
          >
            Portfolio
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-playfair), serif',
              fontWeight: 700,
              fontSize: 'clamp(44px, 7vw, 82px)',
              lineHeight: 1,
            }}
          >
            Galerie
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontStyle: 'italic',
              fontSize: 22,
              opacity: 0.7,
              marginTop: 18,
            }}
          >
            Chaque pièce, des milliers de points posés à la main.
          </p>
          <p
            style={{
              fontSize: 11.5,
              letterSpacing: '0.04em',
              opacity: 0.55,
              margin: '18px auto 0',
              maxWidth: 520,
              lineHeight: 1.6,
              transition: 'opacity .4s ease',
            }}
          >
            {themeHint(dark)}
          </p>
        </header>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginBottom: 50 }}>
          {FILTERS.map((name) => {
            const active = filter === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setFilter(name)}
                style={{
                  padding: '9px 20px',
                  borderRadius: 40,
                  border: '1px solid currentColor',
                  cursor: 'pointer',
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: '0.16em',
                  transition: 'background .3s ease, color .3s ease, opacity .3s ease',
                  background: active ? pal.fg : 'transparent',
                  color: active ? pal.bg : pal.fg,
                  opacity: active ? 1 : 0.6,
                }}
              >
                {name}
              </button>
            );
          })}
        </div>

        <div style={{ transition: 'padding-right .55s cubic-bezier(.4,0,.2,1)', paddingRight: selected ? 'min(486px, 50vw)' : '0px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, 230px)',
              justifyContent: 'center',
              gap: '26px 24px',
            }}
          >
            {WORKS.map((w) => {
              const visible = filter === 'Tout' || w.cat === filter;
              const ringColor = selected && selected.slot === w.slot ? 'currentColor' : 'transparent';
              return (
                <button
                  key={w.slot}
                  type="button"
                  onClick={() => setSelected(w)}
                  className="hs-work"
                  style={{
                    display: visible ? 'block' : 'none',
                    width: '100%',
                    margin: 0,
                    padding: 0,
                    border: 'none',
                    background: 'transparent',
                    color: 'inherit',
                    textAlign: 'left',
                    cursor: 'pointer',
                    font: 'inherit',
                  }}
                >
                  <div
                    style={{
                      overflow: 'hidden',
                      borderRadius: 4,
                      outline: `2px solid ${ringColor}`,
                      outlineOffset: 3,
                      transition: 'outline-color .35s ease',
                    }}
                  >
                    <ImageSlot
                      aspectRatio="4 / 5"
                      placeholder={w.title}
                      filter={artFilter}
                      noPointer
                      sizes="230px"
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: 12,
                      marginTop: 12,
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 17 }}>{w.title}</span>
                    <span
                      style={{
                        fontSize: 10,
                        textTransform: 'uppercase',
                        letterSpacing: '0.16em',
                        opacity: 0.5,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {w.medium}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {selected && <WorkDrawer work={selected} artFilter={artFilter} onClose={() => setSelected(null)} />}
    </>
  );
}
