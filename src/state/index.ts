export { store } from './store';

export type { AppDispatch, RootState } from './store';

export { useAppDispatch, useAppSelector } from './hooks';

export { default as garageReducer } from './slices/garageSlice';
export { default as uiReducer } from './slices/uiSlice';
export { default as winnersReducer } from './slices/winnersSlice';
export { engineReducer } from './slices/engine';

export {
  fetchCars,
  addCar,
  editCar,
  removeCar,
  generateCars,
  setGaragePage,
} from './slices/garageSlice';

export {
  clearSelectedCar,
  resetCreateForm,
  resetEditForm,
  selectCar,
  setCreateColor,
  setCreateName,
  setEditColor,
  setEditName,
  setRaceRunning,
} from './slices/uiSlice';

export { fetchWinners, setWinnersPage, setWinnersSort } from './slices/winnersSlice';

export {
  driveStartedCar,
  resetCarProgress,
  resetManyCarsProgress,
  startCarEngine,
  stopCarEngine,
} from './slices/engine';
