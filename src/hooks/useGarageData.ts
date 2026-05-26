import { useEffect } from 'react';

import { GARAGE_LIMIT } from '@/constants';
import {
  useAppDispatch,
  useAppSelector,
  fetchCars,
  resetEditForm,
  setEditColor,
  setEditName,
} from '@/state';

export function useGarageData() {
  const dispatch = useAppDispatch();

  const garage = useAppSelector((state) => state.garage);
  const ui = useAppSelector((state) => state.ui);
  const engineCars = useAppSelector((state) => state.engine.cars);

  const selectedCar = garage.cars.find((car) => car.id === ui.selectedCarId);
  const totalPages = Math.ceil(garage.totalCount / GARAGE_LIMIT);

  useEffect(() => {
    void dispatch(fetchCars(garage.page));
  }, [dispatch, garage.page]);

  useEffect(() => {
    if (!selectedCar) {
      dispatch(resetEditForm());
      return;
    }

    dispatch(setEditName(selectedCar.name));
    dispatch(setEditColor(selectedCar.color));
  }, [dispatch, selectedCar]);

  return {
    garage,
    ui,
    engineCars,
    totalPages,
  };
}
