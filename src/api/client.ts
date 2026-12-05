export type ApiGetOptions = {
  /** Query string values (omitted keys are skipped) */
  params?: Record<string, string | number | boolean | undefined | null>;
  signal?: AbortSignal;
  headers?: HeadersInit;
};

/**
 * Absolute origin for API calls. Uses `NEXT_PUBLIC_API_URL` when set, otherwise
 * the current origin (browser) or localhost / Vercel URL on the server.
 */
export function getBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  if (typeof window !== 'undefined') return window.location.origin;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

function buildGetUrl(endpoint: string, params?: ApiGetOptions['params']): string {
  const path = endpoint.startsWith('http')
    ? endpoint
    : `${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const url = new URL(path, getBaseUrl());

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

export const apiClient = {
  async get<T>(endpoint: string, options: ApiGetOptions = {}): Promise<T> {
    const { params, signal, headers } = options;
    const url = buildGetUrl(endpoint, params);

    const response = await fetch(url, {
      method: 'GET',
      signal,
      headers,
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`GET ${url} failed: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  },
};
