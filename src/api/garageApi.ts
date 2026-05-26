import { apiClient, apiClientWithTotal } from '@/api';

import type { Car, CreateCarDto, UpdateCarDto } from '@/types';

interface GetCarsParams {
  page: number;
  limit: number;
}

export function getCars({ page, limit }: GetCarsParams) {
  return apiClientWithTotal<Car>('/garage', {
    params: {
      _page: page,
      _limit: limit,
    },
  });
}

export function getCar(id: number) {
  return apiClient<Car>(`/garage/${id}`);
}

export function createCar(data: CreateCarDto) {
  return apiClient<Car>('/garage', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateCar(id: number, data: UpdateCarDto) {
  return apiClient<Car>(`/garage/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export function deleteCar(id: number) {
  return apiClient<void>(`/garage/${id}`, {
    method: 'DELETE',
  });
}
