import type { FormEvent } from 'react';

import {
  useAppDispatch,
  addCar,
  editCar,
  fetchCars,
  clearSelectedCar,
  resetCreateForm,
  resetEditForm,
} from '@/state';

interface UseGarageFormsParams {
  page: number;
  selectedCarId: number | null;
  createName: string;
  createColor: string;
  editName: string;
  editColor: string;
}

export function useGarageForms({
  page,
  selectedCarId,
  createName,
  createColor,
  editName,
  editColor,
}: UseGarageFormsParams) {
  const dispatch = useAppDispatch();

  const handleCreateCar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = createName.trim();

    if (!trimmedName) return;

    await dispatch(addCar({ name: trimmedName, color: createColor }));
    dispatch(resetCreateForm());
    void dispatch(fetchCars(page));
  };

  const handleEditCar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedCarId) return;

    const trimmedName = editName.trim();

    if (!trimmedName) return;

    await dispatch(
      editCar({
        id: selectedCarId,
        data: { name: trimmedName, color: editColor },
      }),
    );

    dispatch(clearSelectedCar());
    dispatch(resetEditForm());
    void dispatch(fetchCars(page));
  };

  return {
    handleCreateCar,
    handleEditCar,
  };
}
