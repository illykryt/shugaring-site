import type { GoogleReviewRow } from '@/api/supabase';

/** A google_reviews row ready to upsert (no DB-generated columns). */
export type GoogleReviewInsert = Omit<GoogleReviewRow, 'id' | 'fetched_at'>;

/** Subset of the Places API (New) review shape we consume. */
type PlacesReview = {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  text?: { text?: string; languageCode?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

type PlaceDetailsResponse = {
  reviews?: PlacesReview[];
};

const PLACES_ENDPOINT = 'https://places.googleapis.com/v1';

/**
 * Fetch reviews for the configured place from the Google Places API (New).
 * Google returns at most 5 "most relevant" reviews — there is no pagination.
 */
export async function fetchGooglePlaceReviews(signal?: AbortSignal): Promise<GoogleReviewInsert[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    throw new Error('Missing env vars: set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID');
  }

  const response = await fetch(`${PLACES_ENDPOINT}/places/${placeId}`, {
    method: 'GET',
    signal,
    cache: 'no-store',
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'reviews',
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Places API failed: ${response.status} ${response.statusText} — ${body}`);
  }

  const data = (await response.json()) as PlaceDetailsResponse;

  return (data.reviews ?? [])
    .filter((review) => typeof review.rating === 'number')
    .map((review) => ({
      external_id: review.name ?? null,
      author_name: review.authorAttribution?.displayName ?? 'Anonymous',
      author_photo_url: review.authorAttribution?.photoUri ?? null,
      author_url: review.authorAttribution?.uri ?? null,
      rating: review.rating as number,
      text: review.text?.text ?? null,
      language_code: review.text?.languageCode ?? null,
      relative_time: review.relativePublishTimeDescription ?? null,
      published_at: review.publishTime ?? null,
    }));
}
