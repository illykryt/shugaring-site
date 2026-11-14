import { NextResponse } from 'next/server';

import { getSupabase, toReview } from '@/api/supabase';
import type { ApiResponse } from '@/types/api';
import type { Review } from '@/types/review';

export async function GET() {
  const supabase = getSupabase();

  const { data, error } = await supabase
    .from('google_reviews')
    .select('*')
    .order('published_at', { ascending: false, nullsFirst: false });

  if (error) {
    return NextResponse.json<ApiResponse<Review[]>>(
      { success: false, message: error.message, data: [] },
      { status: 500 }
    );
  }

  return NextResponse.json<ApiResponse<Review[]>>({
    success: true,
    message: 'Reviews retrieved successfully',
    data: data.map(toReview),
  });
}
