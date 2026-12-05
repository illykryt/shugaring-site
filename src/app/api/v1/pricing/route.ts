import { NextResponse } from 'next/server';

import { pricingItems } from '@/config/pricing';

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Pricing retrieved successfully',
    data: pricingItems,
  });
}
