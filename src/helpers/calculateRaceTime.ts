import { MILLISECONDS_IN_SECOND } from '@/constants';

interface RaceTimeParams {
  distance: number;
  velocity: number;
}

export function calculateRaceTime({ distance, velocity }: RaceTimeParams) {
  return Math.round(distance / velocity);
}

export function convertMillisecondsToSeconds(milliseconds: number) {
  return Number((milliseconds / MILLISECONDS_IN_SECOND).toFixed(2));
}
