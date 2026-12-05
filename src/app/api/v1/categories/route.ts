import { NextResponse } from 'next/server';

import { getSupabase, toCategory } from '@/api/supabase';
import type { ApiResponse, Category } from '@/types/pricing';

export async function GET() {
  const supabase = getSupabase();

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    return NextResponse.json<ApiResponse<Category[]>>(
      { success: false, message: error.message, data: [] },
      { status: 500 }
    );
  }

  return NextResponse.json<ApiResponse<Category[]>>({
    success: true,
    message: 'Categories retrieved successfully',
    data: data.map(toCategory),
  });
}
