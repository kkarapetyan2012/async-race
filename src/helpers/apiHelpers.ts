import type { RequestOptions } from '@/types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:3000';

export function createUrl(endpoint: string, params?: RequestOptions['params']) {
  const url = new URL(`${API_URL}${endpoint}`);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

export function assertResponseOk(response: Response) {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
}

export function getTotalCount<T>(response: Response, items: T[]) {
  return Number(response.headers.get('X-Total-Count') ?? items.length);
}
