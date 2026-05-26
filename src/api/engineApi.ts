import { apiClient } from '@/api';

import type { DriveResponse, EngineResponse, EngineStatus } from '@/types';

interface EngineParams {
  id: number;
  status: EngineStatus;
}

export function updateEngine({ id, status }: EngineParams) {
  return apiClient<EngineResponse>('/engine', {
    method: 'PATCH',
    params: {
      id,
      status,
    },
  });
}

export function startEngine(id: number) {
  return updateEngine({
    id,
    status: 'started',
  });
}

export function stopEngine(id: number) {
  return updateEngine({
    id,
    status: 'stopped',
  });
}

export function driveCar(id: number) {
  return apiClient<DriveResponse>('/engine', {
    method: 'PATCH',
    params: {
      id,
      status: 'drive',
    },
  });
}
