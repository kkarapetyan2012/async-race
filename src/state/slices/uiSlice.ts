import { createSlice } from '@reduxjs/toolkit';

import { DEFAULT_CAR_COLOR, DEFAULT_CAR_NAME } from '@/constants';

interface UiState {
  selectedCarId: number | null;
  createName: string;
  createColor: string;
  editName: string;
  editColor: string;
  isRaceRunning: boolean;
}

const initialState: UiState = {
  selectedCarId: null,
  createName: DEFAULT_CAR_NAME,
  createColor: DEFAULT_CAR_COLOR,
  editName: '',
  editColor: DEFAULT_CAR_COLOR,
  isRaceRunning: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    selectCar(state, action: { payload: number | null }) {
      state.selectedCarId = action.payload;
    },
    clearSelectedCar(state) {
      state.selectedCarId = null;
    },
    setCreateName(state, action: { payload: string }) {
      state.createName = action.payload;
    },
    setCreateColor(state, action: { payload: string }) {
      state.createColor = action.payload;
    },
    setEditName(state, action: { payload: string }) {
      state.editName = action.payload;
    },
    setEditColor(state, action: { payload: string }) {
      state.editColor = action.payload;
    },
    resetCreateForm(state) {
      state.createName = DEFAULT_CAR_NAME;
      state.createColor = DEFAULT_CAR_COLOR;
    },
    resetEditForm(state) {
      state.editName = '';
      state.editColor = DEFAULT_CAR_COLOR;
    },
    setRaceRunning(state, action: { payload: boolean }) {
      state.isRaceRunning = action.payload;
    },
  },
});

export const {
  selectCar,
  clearSelectedCar,
  setCreateName,
  setCreateColor,
  setEditName,
  setEditColor,
  resetCreateForm,
  resetEditForm,
  setRaceRunning,
} = uiSlice.actions;

export default uiSlice.reducer;
