export interface CarEngineState {
  isStarted: boolean;
  isDriving: boolean;
  isStopped: boolean;
  progress: number;
  duration: number;
  error: string | null;
}

export interface EngineState {
  cars: Record<number, CarEngineState>;
}

export interface EngineThunkResult {
  carId: number;
}

export interface StartEngineThunkResult extends EngineThunkResult {
  duration: number;
}
