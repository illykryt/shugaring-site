/**
 * Single source of truth for SEO: metadata, structured data, sitemap, robots, manifest.
 * Set NEXT_PUBLIC_SITE_URL in production if the domain ever changes.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://epilstudio.com.ua').replace(
  /\/$/,
  ''
);

/** Google Analytics 4 measurement ID from NEXT_PUBLIC_GA_ID. Unset → analytics off. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const site = {
  name: 'Epilstudio',
  tagline: 'Студія гладенької шкіри',
  title: 'Шугаринг і воскова епіляція в Києві — Epilstudio',
  description:
    'Шугаринг і воскова епіляція в Києві біля м. Шулявська. Досвід майстра понад 7 років, одноразові матеріали, повна стерильність і делікатний підхід. Записуйтесь: +38 097 390 9127.',
  keywords: [
    'шугаринг',
    'шугаринг Київ',
    'воскова епіляція',
    'воскова епіляція Київ',
    'ваксинг',
    'депіляція',
    'епіляція Київ',
    'шугаринг бікіні',
    'глибоке бікіні',
    'шугаринг ніг',
    'епіляція пахв',
    'шугаринг Шулявка',
    'шугаринг Солом’янський район',
    'майстер шугарингу',
  ],
  locale: 'uk_UA',
  phone: '+380973909127',
  phoneDisplay: '+38 097 390 9127',
  address: {
    streetAddress: 'вул. Михайла Брайчевського, 9',
    addressLocality: 'Київ',
    addressRegion: 'Київ',
    addressCountry: 'UA',
  },
  geo: { latitude: 50.448984, longitude: 30.446735 },
  mapUrl: 'https://maps.app.goo.gl/m3Ytr1xWmEmSx1xJA',
  social: {
    instagram: 'https://www.instagram.com/shugaring_studio/',
    telegram: 'https://t.me/shugaring_studio',
  },
  themeColor: '#B89B84',
  backgroundColor: '#FFFEFD',
} as const;
