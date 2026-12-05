import type { Metadata } from 'next';

import { getSupabase, toCategory, toService } from '@/api/supabase';
import { Homepage } from '@/components/Homepage';
import type { PriceGroup } from '@/types/pricing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Epilstudio',
  description: 'Shugaring Studio',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Epilstudio',
    description: 'Shugaring Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Epilstudio',
    description: 'Shugaring Studio',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Epilstudio',
  url: 'https://www.epilstudio.com',
  logo: 'https://www.epilstudio.com/assets/logo.png',
  sameAs: [
    'https://linkedin.com/company/epilstudio',
    'https://x.com/epilstudio',
    'https://instagram.com/epilstudio',
  ],
  description: 'Epilstudio is the #1 shugaring studio in the Kyiv.',
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Epilstudio',
  url: 'https://www.epilstudio.com/',
  description: 'Epilstudio is the #1 shugaring studio in the Kyiv.',
  keywords: [
    'shugaring',
    'shugaring studio',
    'shugaring in Kyiv',
    'shugaring in Ukraine',
    'shugaring in Europe',
    'shugaring in the world',
  ],
};

export default async function Home() {
  let priceGroups: PriceGroup[] = [];

  // Query Supabase directly: a server component must not fetch its own API over
  // HTTP (on Hostinger the app is not reachable at localhost:PORT).
  try {
    const supabase = getSupabase();
    const [categoriesRes, servicesRes] = await Promise.all([
      supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
    ]);

    if (categoriesRes.error) throw categoriesRes.error;
    if (servicesRes.error) throw servicesRes.error;

    const services = servicesRes.data.map(toService);
    priceGroups = categoriesRes.data.map(toCategory).map((category) => ({
      category,
      services: services.filter((service) => service.categoryId === category.id),
    }));
  } catch (error) {
    // Supabase недоступний — Homepage покаже порожній стан
    console.error('Failed to load pricing', error);
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Homepage priceGroups={priceGroups} />
    </>
  );
}
