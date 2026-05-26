import { apiClient, apiClientWithTotal } from '@/api';
// import { createFirstWinner, getUpdatedWinner } from '@/helpers';

import type { GetWinnersParams, SaveWinnerParams, Winner } from '@/types';

export function getWinners({ page, limit, sort, order }: GetWinnersParams) {
  return apiClientWithTotal<Winner>('/winners', {
    params: {
      _page: page,
      _limit: limit,
      _sort: sort,
      _order: order,
    },
  });
}

export function getWinner(id: number) {
  return apiClient<Winner>(`/winners/${id}`);
}

export function createWinner(winner: Winner) {
  return apiClient<Winner>('/winners', {
    method: 'POST',
    body: JSON.stringify(winner),
  });
}

export function updateWinner(winner: Winner) {
  return apiClient<Winner>(`/winners/${winner.id}`, {
    method: 'PUT',
    body: JSON.stringify(winner),
  });
}

export function deleteWinner(id: number) {
  return apiClient<void>(`/winners/${id}`, {
    method: 'DELETE',
  });
}

export async function saveWinner({ id, time }: SaveWinnerParams) {
  try {
    const winner = await getWinner(id);

    return await updateWinner({
      id,
      wins: winner.wins + 1,
      time: Math.min(winner.time, time),
    });
  } catch {
    return createWinner({
      id,
      wins: 1,
      time,
    });
  }
}
