'use client';

import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { theme } from '@/styles/theme';

export function ThemeProvider({
  children,
  theme: customTheme = theme,
}: {
  children: React.ReactNode;
  theme?: typeof theme;
}) {
  return <StyledThemeProvider theme={customTheme}>{children}</StyledThemeProvider>;
}
