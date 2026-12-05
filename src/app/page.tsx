import type { Metadata } from 'next';

import { Homepage } from '@/components/Homepage';
import { getCategories, getServices } from '@/services/priceService';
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

  try {
    const [categoriesRes, servicesRes] = await Promise.all([getCategories(), getServices()]);
    if (categoriesRes.success && servicesRes.success) {
      priceGroups = categoriesRes.data.map((category) => ({
        category,
        services: servicesRes.data.filter((service) => service.categoryId === category.id),
      }));
    }
  } catch {
    // API недоступний — Homepage покаже порожній стан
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
