export type { ApiResponse } from './api';
export type PricingItemType = 'main' | 'additional' | 'alginate';

export type PricingItem = {
  id: number;
  title: string;
  price: string;
  type: PricingItemType;
};

/** A pricing category (e.g. "ШУГАРИНГ/ВАКСИНГ"). */
export type Category = {
  id: number;
  slug: string;
  title: string;
  sortOrder: number;
};

/** A single service line within a category. */
export type Service = {
  id: number;
  categoryId: number;
  name: string;
  description: string | null;
  /** Primary price in UAH. */
  price: number;
  /** Secondary price for "650/500"-style positions, otherwise null. */
  priceSecondary: number | null;
  sortOrder: number;
};

/** A category together with its services, ready for display. */
export type PriceGroup = {
  category: Category;
  services: Service[];
};
