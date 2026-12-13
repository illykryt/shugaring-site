import type { Metadata } from 'next';

import { getSupabase, toCategory, toService } from '@/api/supabase';
import { Homepage } from '@/components/Homepage';
import { SITE_URL, site } from '@/config/site';
import type { PriceGroup } from '@/types/pricing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

/** Structured data (schema.org) so Google can show the studio as a local business. */
function buildJsonLd(priceGroups: PriceGroup[]) {
  const businessId = `${SITE_URL}/#business`;

  const offerCatalog = priceGroups.length
    ? {
        '@type': 'OfferCatalog',
        name: 'Ціни та послуги',
        itemListElement: priceGroups.map(({ category, services }) => ({
          '@type': 'OfferCatalog',
          name: category.title,
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            price: service.price,
            priceCurrency: 'UAH',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              ...(service.description ? { description: service.description } : {}),
            },
          })),
        })),
      }
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BeautySalon',
        '@id': businessId,
        name: site.name,
        alternateName: site.tagline,
        description: site.description,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image.jpg`,
        logo: `${SITE_URL}/icon-512.png`,
        telephone: site.phone,
        priceRange: '₴₴',
        currenciesAccepted: 'UAH',
        address: { '@type': 'PostalAddress', ...site.address },
        geo: { '@type': 'GeoCoordinates', ...site.geo },
        hasMap: site.mapUrl,
        areaServed: { '@type': 'City', name: 'Київ' },
        sameAs: [site.social.instagram, site.social.telegram],
        knowsLanguage: ['uk'],
        ...(offerCatalog ? { hasOfferCatalog: offerCatalog } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: site.name,
        url: SITE_URL,
        inLanguage: 'uk-UA',
        publisher: { '@id': businessId },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: site.title,
        description: site.description,
        inLanguage: 'uk-UA',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': businessId },
      },
    ],
  };
}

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(priceGroups)).replace(/</g, '\\u003c'),
        }}
      />
      <Homepage priceGroups={priceGroups} />
    </>
  );
}
