import type { CarEngineState, EngineState } from '@/types';

export const initialCarEngineState: CarEngineState = {
  isStarted: false,
  isDriving: false,
  isStopped: false,
  progress: 0,
  duration: 0,
  error: null,
};

export function resetEngineState(carState: CarEngineState) {
  carState.isStarted = false;
  carState.isDriving = false;
  carState.isStopped = true;
  carState.progress = 0;
  carState.duration = 0;
  carState.error = null;
}

export function getCarState(state: EngineState, carId: number) {
  if (!state.cars[carId]) {
    state.cars[carId] = { ...initialCarEngineState };
  }

  return state.cars[carId];
}
