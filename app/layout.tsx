import './globals.css';
import type { Metadata } from 'next';
import { fontVariables } from '@/lib/fonts';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { THEME_SCRIPT } from '@/components/theme/themeScript';

export const metadata: Metadata = {
  title: 'HappySoul Illustrate — Illustration au pointillé',
  description:
    'Illustrations au pointillé (stippling), entièrement faites à la main. Des milliers de points, une seule âme.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={fontVariables}>
        {/* Pose data-theme avant le premier paint (anti-flash). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
