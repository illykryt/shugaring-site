import { HomepageLayout } from '@/components/HomepageLayout';

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <HomepageLayout>{children}</HomepageLayout>;
}
