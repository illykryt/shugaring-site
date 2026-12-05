'use client';

import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* 1. Use a more-intuitive box-sizing model */
  *, *::before, *::after {
    box-sizing: border-box;
  }

  /* 2. Remove default margin */
  * {
    margin: 0;
  }

  

  /* 3. Enable keyword animations */
  @media (prefers-reduced-motion: no-preference) {
    html {
      interpolate-size: allow-keywords;
    }
  }

  html:has([data-scrollbar-gutter="stable"]) {
    scrollbar-gutter: stable;
  }

  /* Safari uses overlay scrollbars — disable gutter to avoid dead space */
  @supports (hanging-punctuation: first) {
    html:has([data-scrollbar-gutter="stable"]) {
      scrollbar-gutter: auto;
    }
  }

  body {
    font-family: ${({ theme }) => theme.fonts.tenorSans};
    /* 4. Add accessible line-height */
    line-height: 1.5;
    /* 5. Improve text rendering */
    -webkit-font-smoothing: antialiased;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  /* 6. Improve media defaults */
  img, picture, video, canvas, svg {
    display: block;
    max-width: 100%;
  }

  /* 7. Inherit fonts for form controls */
  input, button, textarea, select {
    font: inherit;
  }

  /* 8. Avoid text overflows */
  p, h1, h2, h3, h4, h5, h6 {
    overflow-wrap: break-word;
  }

  /* 9. Improve line wrapping */
  p {
    text-wrap: pretty;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.noirPro};
    text-wrap: balance;
  }

  /*
    10. Create a root stacking context
  */
  #root, #__next {
    isolation: isolate;
  }

  /* 11. Remove default list styles */
  ul, ol {
    list-style: none;
    padding: 0;
    margin: 0;
  }

`;

export default GlobalStyles;
