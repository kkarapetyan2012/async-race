import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getCar, getWinners } from '@/api';
import { WINNERS_LIMIT } from '@/constants';

import type { SortOrder, WinnerWithCar, WinnersSortField } from '@/types';

interface WinnersState {
  winners: WinnerWithCar[];
  totalCount: number;
  page: number;
  sort: WinnersSortField;
  order: SortOrder;
  isLoading: boolean;
  error: string | null;
}

const initialState: WinnersState = {
  winners: [],
  totalCount: 0,
  page: 1,
  sort: 'wins',
  order: 'DESC',
  isLoading: false,
  error: null,
};

export const fetchWinners = createAsyncThunk(
  'winners/fetchWinners',
  async ({ page, sort, order }: { page: number; sort: WinnersSortField; order: SortOrder }) => {
    const winnersResponse = await getWinners({
      page,
      limit: WINNERS_LIMIT,
      sort,
      order,
    });

    const winnersWithCars: WinnerWithCar[] = [];

    for (const winner of winnersResponse.items) {
      try {
        const car = await getCar(winner.id);

        winnersWithCars.push({
          ...winner,
          name: car.name,
          color: car.color,
        });
      } catch {
        // This winner has no car in garage, so we do not show it in UI.
      }
    }

    return {
      items: winnersWithCars,
      totalCount: winnersWithCars.length,
    };
  },
);

const winnersSlice = createSlice({
  name: 'winners',
  initialState,
  reducers: {
    setWinnersPage(state, action: { payload: number }) {
      state.page = action.payload;
    },
    setWinnersSort(state, action: { payload: WinnersSortField }) {
      if (state.sort === action.payload) {
        state.order = state.order === 'ASC' ? 'DESC' : 'ASC';
        return;
      }

      state.sort = action.payload;
      state.order = 'ASC';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWinners.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWinners.fulfilled, (state, action) => {
        state.isLoading = false;
        state.winners = action.payload.items;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchWinners.rejected, (state) => {
        state.isLoading = false;
        state.error = 'Failed to load winners';
      });
  },
});

export const { setWinnersPage, setWinnersSort } = winnersSlice.actions;

export default winnersSlice.reducer;
