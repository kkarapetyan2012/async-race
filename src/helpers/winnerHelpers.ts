import type { Winner } from '@/types';

export function getUpdatedWinner(winner: Winner, time: number): Winner {
  return {
    id: winner.id,
    wins: winner.wins + 1,
    time: Math.min(winner.time, time),
  };
}

export function createFirstWinner(id: number, time: number): Winner {
  return {
    id,
    wins: 1,
    time,
  };
}
