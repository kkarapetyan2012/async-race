import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { deleteWinner, getWinner, createCar, deleteCar, getCars, updateCar } from '@/api';
import { GARAGE_LIMIT, RANDOM_CARS_COUNT } from '@/constants';
import { generateRandomCar } from '@/helpers';

import type { Car, CreateCarDto, UpdateCarDto } from '@/types';

interface GarageState {
  cars: Car[];
  totalCount: number;
  page: number;
  isLoading: boolean;
  isGenerating: boolean;
  error: string | null;
}

const initialState: GarageState = {
  cars: [],
  totalCount: 0,
  page: 1,
  isLoading: false,
  isGenerating: false,
  error: null,
};

export const fetchCars = createAsyncThunk('garage/fetchCars', async (page: number) =>
  getCars({
    page,
    limit: GARAGE_LIMIT,
  }),
);

export const addCar = createAsyncThunk('garage/addCar', async (data: CreateCarDto) =>
  createCar(data),
);

export const editCar = createAsyncThunk(
  'garage/editCar',
  async ({ id, data }: { id: number; data: UpdateCarDto }) => updateCar(id, data),
);

export const removeCar = createAsyncThunk('garage/removeCar', async (id: number) => {
  try {
    await getWinner(id);
    await deleteWinner(id);
  } catch {
    // Winner does not exist. Continue deleting car.
  }

  await deleteCar(id);

  return id;
});

export const generateCars = createAsyncThunk('garage/generateCars', async () => {
  const requests = Array.from({ length: RANDOM_CARS_COUNT }, () => createCar(generateRandomCar()));

  await Promise.all(requests);
});

const garageSlice = createSlice({
  name: 'garage',
  initialState,
  reducers: {
    setGaragePage(state, action: { payload: number }) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cars = action.payload.items;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchCars.rejected, (state) => {
        state.isLoading = false;
        state.error = 'Failed to load cars';
      })
      .addCase(addCar.fulfilled, (state) => {
        state.totalCount += 1;
      })
      .addCase(editCar.fulfilled, (state, action) => {
        const carIndex = state.cars.findIndex((car) => car.id === action.payload.id);

        if (carIndex !== -1) {
          state.cars[carIndex] = action.payload;
        }
      })
      .addCase(removeCar.fulfilled, (state, action) => {
        state.cars = state.cars.filter((car) => car.id !== action.payload);
        state.totalCount = Math.max(0, state.totalCount - 1);
      })
      .addCase(generateCars.pending, (state) => {
        state.isGenerating = true;
        state.error = null;
      })
      .addCase(generateCars.fulfilled, (state) => {
        state.isGenerating = false;
        state.totalCount += RANDOM_CARS_COUNT;
      })
      .addCase(generateCars.rejected, (state) => {
        state.isGenerating = false;
        state.error = 'Failed to generate cars';
      });
  },
});

export const { setGaragePage } = garageSlice.actions;

export default garageSlice.reducer;
