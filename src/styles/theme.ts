import { noirPro } from '@/fonts/noir-pro';
import { tenorSans } from '@/fonts/tenor-sans';
import { media } from '@/styles/helpers/media';

const baseTheme = {
  colors: {
    background: 'rgba(255, 254, 253, 1)',
    primaryMain: 'rgba(230, 207, 194, 1)',
    accentSoft: 'rgba(184, 155, 132, 1)',
    textPrimary: 'rgba(62, 47, 40, 1)',
    rewies: 'rgba(255, 244, 238, 1)',
    headerText: 'rgba(139, 116, 102, 1)',

    // Hover colors
    hover: {
      background: 'rgba(255, 254, 253, 0.8)',
      primaryMain: 'rgba(230, 207, 194, 0.8)',
      accentSoft: 'rgba(184, 155, 132, 0.8)',
      textPrimary: 'rgba(62, 47, 40, 0.8)',
      rewies: 'rgba(255, 244, 238, 0.8)',
      headerText: 'rgba(139, 116, 102, 0.8)',
    },
  },

  borderRadius: {
    xs: '4px',
    sm: '6px',
    md: '10px',
    lg: '16px',
    half: '50%',
  },

  zIndex: {
    sticky: 1020,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
    dropdown: 1080,
    toast: 1090,
  },

  spacing: {
    xxs: '2px',
    xs: '4px',
    sm: '8px',
    base: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '40px',
    inputPadding: '11px',
  },

  fonts: {
    noirPro: '"Noir Pro", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    tenorSans: '"Tenor Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },

  fontSize: {
    text: {
      xs: '10px',
      sm: '12px',
      base: '16px',
      big: '18px',
      md: '20px',
      lg: '22px',
    },
    heading: {
      h5: '24px',
      h4: '28px',
      h3: '20px',
      h2: '34px',
      h1: '56px',
      xl: '64px',
    },
  },

  boxShadow: {
    xxs: '0 2px 4px 0 rgba(21, 30, 123, 0.08)',
    xs: '0px 2px 6px 0px rgba(21, 30, 123, 0.16)',
    sm: '0px 4px 10px 0px rgba(21, 30, 123, 0.14)',
    md: '0px 6px 14px 0px rgba(21, 30, 123, 0.12)',
    lg: '0px 8px 20px 0px rgba(21, 30, 123, 0.10)',
    xl: '0px 12px 28px 0px rgba(21, 30, 123, 0.08)',
    custom: '0 1px 4px 0 rgba(21, 30, 123, 0.12)',
  },

  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  },

  container: {
    maxWidthWide: '1600px',
    maxWidth: '1440px',
    maxWidthMd: '1320px',
  },

  breakpoints: {
    xs: '374px',
    sm: '427px',
    md: '767px',
    lg: '1023px',
    xl: '1279px',
    xxl: '1919px',
  },

  transition: {
    default: '0.2s ease',
    fast: '0.1s ease',
    slow: '0.3s ease',
  },
} as const;

const theme = {
  ...baseTheme,
  fonts: {
    noirPro: noirPro.style.fontFamily,
    tenorSans: tenorSans.style.fontFamily,
  },
};

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: typeof baseTheme.colors;
    spacing: typeof baseTheme.spacing;
    fonts: {
      noirPro: string;
      tenorSans: string;
    };
    fontSize: typeof baseTheme.fontSize;
    boxShadow: typeof baseTheme.boxShadow;
    fontWeight: typeof baseTheme.fontWeight;
    container: typeof baseTheme.container;
    borderRadius: typeof baseTheme.borderRadius;
    breakpoints: typeof baseTheme.breakpoints;
    zIndex: typeof baseTheme.zIndex;
    transition: typeof baseTheme.transition;
  }
}

export { theme, media };
