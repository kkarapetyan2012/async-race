import { createAsyncThunk } from '@reduxjs/toolkit';

import { driveCar, startEngine, stopEngine } from '@/api';
import { calculateRaceTime } from '@/helpers';

import type { EngineThunkResult, StartEngineThunkResult } from '@/types';

export const startCarEngine = createAsyncThunk<StartEngineThunkResult, number>(
  'engine/startCarEngine',
  async (carId) => {
    const engine = await startEngine(carId);
    const duration = calculateRaceTime(engine);

    return { carId, duration };
  },
);

export const driveStartedCar = createAsyncThunk<
  EngineThunkResult,
  number,
  { rejectValue: EngineThunkResult }
>('engine/driveStartedCar', async (carId, { rejectWithValue }) => {
  try {
    await driveCar(carId);

    return { carId };
  } catch {
    return rejectWithValue({ carId });
  }
});

export const stopCarEngine = createAsyncThunk<EngineThunkResult, number>(
  'engine/stopCarEngine',
  async (carId) => {
    try {
      await stopEngine(carId);
    } catch {
      // Car may already be stopped.
    }

    return { carId };
  },
);
