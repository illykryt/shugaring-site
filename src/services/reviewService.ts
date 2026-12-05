import { apiClient } from '@/api/client';
import type { ApiResponse } from '@/types/api';
import type { Review } from '@/types/review';

/** Reviews served from the Supabase cache (populated by the sync job). */
export async function getReviews(): Promise<ApiResponse<Review[]>> {
  return apiClient.get<ApiResponse<Review[]>>('/api/v1/reviews');
}
