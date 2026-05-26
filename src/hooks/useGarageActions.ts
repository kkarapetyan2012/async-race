import {
  useAppDispatch,
  fetchCars,
  generateCars,
  removeCar,
  setGaragePage,
  clearSelectedCar,
  resetEditForm,
  selectCar,
} from '@/state';

interface UseGarageActionsParams {
  page: number;
  carsCount: number;
  selectedCarId: number | null;
}

export function useGarageActions({ page, carsCount, selectedCarId }: UseGarageActionsParams) {
  const dispatch = useAppDispatch();

  const handleSelectCar = (id: number) => {
    dispatch(selectCar(id));
  };

  const handleDeleteCar = async (id: number) => {
    await dispatch(removeCar(id));

    if (selectedCarId === id) {
      dispatch(clearSelectedCar());
      dispatch(resetEditForm());
    }

    const isLastCarOnPage = carsCount === 1;
    const canMoveToPreviousPage = page > 1;

    if (isLastCarOnPage && canMoveToPreviousPage) {
      dispatch(setGaragePage(page - 1));
      return;
    }

    void dispatch(fetchCars(page));
  };

  const handleGenerateCars = async () => {
    await dispatch(generateCars());
    void dispatch(fetchCars(page));
  };

  return {
    handleSelectCar,
    handleDeleteCar,
    handleGenerateCars,
  };
}
