import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import type { Category, Service } from '@/types/pricing';
import type { Review } from '@/types/review';

/** Raw row shapes as returned by Supabase (snake_case columns). */
export type CategoryRow = {
  id: number;
  slug: string;
  title: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type ServiceRow = {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: number;
  price_secondary: number | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type GoogleReviewRow = {
  id: number;
  external_id: string | null;
  author_name: string;
  author_photo_url: string | null;
  author_url: string | null;
  rating: number;
  text: string | null;
  language_code: string | null;
  relative_time: string | null;
  published_at: string | null;
  fetched_at: string;
};

type Table<Row> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      categories: Table<CategoryRow>;
      services: Table<ServiceRow>;
      google_reviews: Table<GoogleReviewRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

let client: SupabaseClient<Database> | null = null;

/**
 * Server-side Supabase client. RLS allows anonymous reads of active rows, so the
 * public anon key is sufficient for the read-only pricing endpoints.
 */
export function getSupabase(): SupabaseClient<Database> {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Missing Supabase env vars: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
    );
  }

  client = createClient<Database>(url, anonKey, {
    auth: { persistSession: false },
  });

  return client;
}

let adminClient: SupabaseClient<Database> | null = null;

/**
 * Privileged server-side client using the service-role key. Bypasses RLS — use
 * ONLY in trusted server code (e.g. the reviews sync job), never in the browser.
 */
export function getSupabaseAdmin(): SupabaseClient<Database> {
  if (adminClient) return adminClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      'Missing Supabase env vars: set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY'
    );
  }

  adminClient = createClient<Database>(url, serviceKey, {
    auth: { persistSession: false },
  });

  return adminClient;
}

/** Map a raw category row to the camelCase domain type. */
export function toCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    sortOrder: row.sort_order,
  };
}

/** Map a raw service row to the camelCase domain type. */
export function toService(row: ServiceRow): Service {
  return {
    id: row.id,
    categoryId: row.category_id,
    name: row.name,
    description: row.description,
    price: row.price,
    priceSecondary: row.price_secondary,
    sortOrder: row.sort_order,
  };
}

/** Map a raw google_reviews row to the camelCase domain type. */
export function toReview(row: GoogleReviewRow): Review {
  return {
    id: row.id,
    authorName: row.author_name,
    authorPhotoUrl: row.author_photo_url,
    authorUrl: row.author_url,
    rating: row.rating,
    text: row.text,
    relativeTime: row.relative_time,
    publishedAt: row.published_at,
  };
}
