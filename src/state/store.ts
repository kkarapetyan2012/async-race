import { configureStore } from '@reduxjs/toolkit';

import engineReducer from '@/state/slices/engine/engineSlice';
import garageReducer from '@/state/slices/garageSlice';
import uiReducer from '@/state/slices/uiSlice';
import winnersReducer from '@/state/slices/winnersSlice';

export const store = configureStore({
  reducer: {
    garage: garageReducer,
    winners: winnersReducer,
    ui: uiReducer,
    engine: engineReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
