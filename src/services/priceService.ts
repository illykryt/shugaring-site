import { apiClient } from '@/api/client';
import type { ApiResponse, Category, PricingItem, Service } from '@/types/pricing';

export async function getPrices(): Promise<ApiResponse<PricingItem[]>> {
  return apiClient.get<ApiResponse<PricingItem[]>>('/api/v1/pricing');
}

export async function getCategories(): Promise<ApiResponse<Category[]>> {
  return apiClient.get<ApiResponse<Category[]>>('/api/v1/categories');
}

export async function getServices(categorySlug?: string): Promise<ApiResponse<Service[]>> {
  return apiClient.get<ApiResponse<Service[]>>('/api/v1/services', {
    params: { category: categorySlug },
  });
}
