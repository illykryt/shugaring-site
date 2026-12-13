import { GoogleAnalytics } from '@next/third-parties/google';

import { HomepageLayout } from '@/components/HomepageLayout';
import { GA_ID } from '@/config/site';

// Analytics lives in the public site layout only, so /admin visits are not counted,
// and it loads only in production builds, so local development stays out of the stats.
const isProduction = process.env.NODE_ENV === 'production';

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <HomepageLayout>{children}</HomepageLayout>
      {isProduction && GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
    </>
  );
}
