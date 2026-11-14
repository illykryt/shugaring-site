import { css } from 'styled-components';

import { theme } from '@/styles/theme';

export const media = {
  /** @media (max-width: 1919px) - Extra large screens and below */
  xxl: (...args: Parameters<typeof css>) => css`
    @media (max-width: ${theme.breakpoints.xxl}) {
      ${css(...args)}
    }
  `,
  /** @media (max-width: 1279px) - Large desktop and below */
  xl: (...args: Parameters<typeof css>) => css`
    @media (max-width: ${theme.breakpoints.xl}) {
      ${css(...args)}
    }
  `,
  /** @media (max-width: 1023px) - Desktop and below */
  lg: (...args: Parameters<typeof css>) => css`
    @media (max-width: ${theme.breakpoints.lg}) {
      ${css(...args)}
    }
  `,
  /** @media (max-width: 767px) - Tablet and below */
  md: (...args: Parameters<typeof css>) => css`
    @media (max-width: ${theme.breakpoints.md}) {
      ${css(...args)}
    }
  `,
  /** @media (max-width: 427px) - Large mobile and below */
  sm: (...args: Parameters<typeof css>) => css`
    @media (max-width: ${theme.breakpoints.sm}) {
      ${css(...args)}
    }
  `,
  /** @media (max-width: 374px) - Small mobile and below */
  xs: (...args: Parameters<typeof css>) => css`
    @media (max-width: ${theme.breakpoints.xs}) {
      ${css(...args)}
    }
  `,
};
