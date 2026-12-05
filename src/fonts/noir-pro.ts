import localFont from 'next/font/local';

/**
 * Noir Pro is not available via `next/font/google`. Self-host licensed `.woff2` files here.
 * `NoirPro-Regular.woff2` is currently a placeholder (Inter) so the app builds; replace it with
 * your Noir Pro webfont from your license (e.g. export WOFF2 from the desktop package).
 */
export const noirPro = localFont({
  src: './NoirPro-Regular.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  variable: '--font-noir-pro',
  fallback: [
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'sans-serif',
  ],
});
