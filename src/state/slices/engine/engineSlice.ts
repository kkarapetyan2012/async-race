import { createSlice } from '@reduxjs/toolkit';

import { MAX_CAR_PROGRESS } from '@/constants';

import { getCarState, resetEngineState } from '@/helpers';
import { driveStartedCar, startCarEngine, stopCarEngine } from './engineThunks';

import type { EngineState } from '@/types';

const initialState: EngineState = {
  cars: {},
};

const engineSlice = createSlice({
  name: 'engine',
  initialState,
  reducers: {
    resetCarProgress(state, action: { payload: number }) {
      resetEngineState(getCarState(state, action.payload));
    },
    resetManyCarsProgress(state, action: { payload: number[] }) {
      action.payload.forEach((carId) => {
        resetEngineState(getCarState(state, carId));
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startCarEngine.pending, (state, action) => {
        const carState = getCarState(state, action.meta.arg);

        carState.isStarted = true;
        carState.isDriving = true;
        carState.isStopped = false;
        carState.error = null;
      })
      .addCase(startCarEngine.fulfilled, (state, action) => {
        const carState = getCarState(state, action.payload.carId);

        carState.duration = action.payload.duration;
        carState.progress = MAX_CAR_PROGRESS;
      })
      .addCase(startCarEngine.rejected, (state, action) => {
        const carState = getCarState(state, action.meta.arg);

        resetEngineState(carState);
        carState.error = 'Failed to start engine';
      })
      .addCase(driveStartedCar.pending, (state, action) => {
        const carState = getCarState(state, action.meta.arg);

        carState.isDriving = true;
      })
      .addCase(driveStartedCar.fulfilled, (state, action) => {
        getCarState(state, action.payload.carId).isDriving = false;
      })
      .addCase(driveStartedCar.rejected, (state, action) => {
        if (action.payload) {
          const carState = getCarState(state, action.payload.carId);

          resetEngineState(carState);
          carState.error = 'Engine broken';
        }
      })
      .addCase(stopCarEngine.fulfilled, (state, action) => {
        resetEngineState(getCarState(state, action.payload.carId));
      });
  },
});

export const { resetCarProgress, resetManyCarsProgress } = engineSlice.actions;

export default engineSlice.reducer;
