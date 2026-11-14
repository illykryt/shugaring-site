import { NextResponse, type NextRequest } from 'next/server';

import { getSupabase, toService } from '@/api/supabase';
import type { ApiResponse, Service } from '@/types/pricing';

function fail(message: string, status = 500) {
  return NextResponse.json<ApiResponse<Service[]>>(
    { success: false, message, data: [] },
    { status }
  );
}

export async function GET(request: NextRequest) {
  const supabase = getSupabase();
  const categorySlug = request.nextUrl.searchParams.get('category');

  let categoryId: number | undefined;
  if (categorySlug) {
    const { data: category, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', categorySlug)
      .eq('is_active', true)
      .maybeSingle();

    if (error) return fail(error.message);
    if (!category) return fail(`Unknown category: ${categorySlug}`, 404);
    categoryId = category.id;
  }

  let query = supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (categoryId !== undefined) {
    query = query.eq('category_id', categoryId);
  }

  const { data, error } = await query;
  if (error) return fail(error.message);

  return NextResponse.json<ApiResponse<Service[]>>({
    success: true,
    message: 'Services retrieved successfully',
    data: data.map(toService),
  });
}
