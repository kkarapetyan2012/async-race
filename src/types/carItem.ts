import type { CarEngineState, Car } from '@/types';

export interface CarItemProps {
  car: Car;
  engineState?: CarEngineState;
  isRaceRunning: boolean;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
  onStart: (id: number) => void;
  onStop: (id: number) => void;
}
