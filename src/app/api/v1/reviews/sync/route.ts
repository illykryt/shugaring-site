import { NextResponse, type NextRequest } from 'next/server';

import { fetchGooglePlaceReviews } from '@/api/google';
import { getSupabaseAdmin } from '@/api/supabase';
import type { ApiResponse } from '@/types/api';

type SyncResult = { synced: number };

function fail(message: string, status: number) {
  return NextResponse.json<ApiResponse<SyncResult>>(
    { success: false, message, data: { synced: 0 } },
    { status }
  );
}

/**
 * Pull the latest reviews from Google and replace the cached copy in Supabase.
 * Protected by REVIEWS_SYNC_SECRET — intended to be triggered by a cron job, not
 * by site visitors. Replace-all keeps the cache an exact mirror of Google (so
 * reviews removed on Google's side also disappear here).
 */
export async function POST(request: NextRequest) {
  const secret = process.env.REVIEWS_SYNC_SECRET;
  if (!secret) return fail('REVIEWS_SYNC_SECRET is not configured', 500);

  const provided = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (provided !== secret) return fail('Unauthorized', 401);

  let reviews;
  try {
    reviews = await fetchGooglePlaceReviews(request.signal);
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Failed to fetch reviews', 502);
  }

  const supabase = getSupabaseAdmin();

  // Replace the cache atomically-ish: clear then insert the fresh set.
  const { error: deleteError } = await supabase.from('google_reviews').delete().gte('id', 0);
  if (deleteError) return fail(deleteError.message, 500);

  if (reviews.length > 0) {
    const { error: insertError } = await supabase.from('google_reviews').insert(reviews);
    if (insertError) return fail(insertError.message, 500);
  }

  return NextResponse.json<ApiResponse<SyncResult>>({
    success: true,
    message: `Synced ${reviews.length} reviews`,
    data: { synced: reviews.length },
  });
}
