import type { FormEvent } from 'react';

import type { CarEngineState, Car } from '@/types';

export interface WinnerBanner {
  name: string;
  time: number;
}

export interface GarageContentProps {
  cars: Car[];
  engineCars: Record<number, CarEngineState>;
  totalCount: number;
  page: number;
  totalPages: number;
  selectedCarId: number | null;
  createName: string;
  createColor: string;
  editName: string;
  editColor: string;
  isLoading: boolean;
  isGenerating: boolean;
  isRaceRunning: boolean;
  error: string | null;
  winner: WinnerBanner | null;
  onCreateSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onEditSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCreateNameChange: (value: string) => void;
  onCreateColorChange: (value: string) => void;
  onEditNameChange: (value: string) => void;
  onEditColorChange: (value: string) => void;
  onRace: () => void;
  onResetRace: () => void;
  onGenerateCars: () => void;
  onSelectCar: (id: number) => void;
  onDeleteCar: (id: number) => void;
  onStartCar: (id: number) => void;
  onStopCar: (id: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}
