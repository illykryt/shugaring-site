'use client';

import GlobalStyles from '@/styles/GlobalStyles';
import { theme } from '@/styles/theme';

import { ThemeProvider } from './ThemeProvider';

export default function Providers({
  children,
  theme: customTheme = theme,
}: {
  children: React.ReactNode;
  theme?: typeof theme;
}) {
  return (
    <ThemeProvider theme={customTheme}>
      <GlobalStyles />
      {children}
    </ThemeProvider>
  );
}
