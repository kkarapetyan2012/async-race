import type { CarEngineState, Car } from '@/types';

export interface CarListProps {
  cars: Car[];
  engineCars: Record<number, CarEngineState>;
  isRaceRunning: boolean;
  onSelectCar: (id: number) => void;
  onDeleteCar: (id: number) => void;
  onStartCar: (id: number) => void;
  onStopCar: (id: number) => void;
}
