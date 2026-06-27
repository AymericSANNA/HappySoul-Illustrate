'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';
import { STORAGE_THEME } from '@/lib/theme';

// useLayoutEffect côté client (pré-paint), useEffect au SSR (évite le warning).
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface ThemeContextValue {
  dark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Premier rendu à false (= SSR, pas de mismatch d'hydratation). La resync se
  // fait en layout effect AVANT le paint : le re-render qui en découle précède
  // les effets passifs de DotHills/TitleEngine, donc les couleurs peintes en JS
  // (collines, encre canvas) sont correctes dès la 1re frame en thème sombre.
  const [dark, setDark] = useState(false);

  useIsoLayoutEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  const toggleTheme = useCallback(() => {
    setDark((d) => {
      const next = !d;
      try {
        localStorage.setItem(STORAGE_THEME, next ? 'dark' : 'light');
      } catch {
        /* noop */
      }
      document.documentElement.dataset.theme = next ? 'dark' : 'light';
      return next;
    });
  }, []);

  return <ThemeContext.Provider value={{ dark, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme doit être utilisé dans <ThemeProvider>');
  return ctx;
}
