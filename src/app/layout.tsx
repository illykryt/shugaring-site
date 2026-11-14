import type { Metadata } from 'next';

import { HomepageLayout } from '@/components/HomepageLayout';
import { Providers } from '@/components/Providers';
import StyledComponentsRegistry from '@/styles/registry';

const metadataBase = process.env.NEXT_PUBLIC_API_URL
  ? new URL(process.env.NEXT_PUBLIC_API_URL)
  : undefined;

export const metadata: Metadata = {
  title: {
    default: 'Epilstudio',
    template: '%s | Epilstudio',
  },
  description: 'Epilstudio is the #1 shugaring studio in the Kyiv.',
  ...(metadataBase ? { metadataBase } : {}),
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.json',
  // icons: {
  //   icon: [
  //     { url: '/assets/logo/epi-16.png', sizes: '16x16', type: 'image/png' },
  //     { url: '/assets/logo/epi-32.png', sizes: '32x32', type: 'image/png' },
  //     { url: '/assets/logo/epi-48.png', sizes: '48x48', type: 'image/png' },
  //     { url: '/assets/logo/epi-192.png', sizes: '192x192', type: 'image/png' },
  //     { url: '/assets/logo/epi-512.png', sizes: '512x512', type: 'image/png' },
  //   ],
  //   apple: [
  //     { url: '/assets/logo/epi-120.png', sizes: '120x120', type: 'image/png' },
  //     { url: '/assets/logo/epi-152.png', sizes: '152x152', type: 'image/png' },
  //     { url: '/assets/logo/epi-167.png', sizes: '167x167', type: 'image/png' },
  //     { url: '/assets/logo/epi-180.png', sizes: '180x180', type: 'image/png' },
  //   ],
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <Providers>
            <HomepageLayout>{children}</HomepageLayout>
          </Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
