import { assertResponseOk, createUrl, getTotalCount } from '@/helpers';

import type { ApiResponseWithTotal, RequestOptions } from '@/types';

async function request(endpoint: string, options: RequestOptions = {}) {
  const { params, headers, ...fetchOptions } = options;
  const url = createUrl(endpoint, params);

  return fetch(url, {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });
}

export async function apiClient<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const response = await request(endpoint, options);

  assertResponseOk(response);

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function apiClientWithTotal<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<ApiResponseWithTotal<T>> {
  const response = await request(endpoint, options);

  assertResponseOk(response);

  const items = (await response.json()) as T[];

  return {
    items,
    totalCount: getTotalCount(response, items),
  };
}
