import { GarageContent } from '@/components';
import {
  useGarageActions,
  useGarageData,
  useGarageForms,
  useGaragePagination,
  useGarageRace,
} from '@/hooks';
import { useAppDispatch, setCreateColor, setCreateName, setEditColor, setEditName } from '@/state';

import './GaragePage.css';

function GaragePage() {
  const dispatch = useAppDispatch();
  const { garage, ui, engineCars, totalPages } = useGarageData();

  const { handleCreateCar, handleEditCar } = useGarageForms({
    page: garage.page,
    selectedCarId: ui.selectedCarId,
    createName: ui.createName,
    createColor: ui.createColor,
    editName: ui.editName,
    editColor: ui.editColor,
  });

  const { winner, handleStartCar, handleStopCar, handleRace, handleResetRace } = useGarageRace(
    garage.cars,
    garage.page,
  );

  const { handleSelectCar, handleDeleteCar, handleGenerateCars } = useGarageActions({
    page: garage.page,
    carsCount: garage.cars.length,
    selectedCarId: ui.selectedCarId,
  });

  const { handlePrevPage, handleNextPage } = useGaragePagination({
    page: garage.page,
    totalPages,
  });

  return (
    <main className="page">
      <GarageContent
        cars={garage.cars}
        engineCars={engineCars}
        totalCount={garage.totalCount}
        page={garage.page}
        totalPages={totalPages}
        selectedCarId={ui.selectedCarId}
        createName={ui.createName}
        createColor={ui.createColor}
        editName={ui.editName}
        editColor={ui.editColor}
        isLoading={garage.isLoading}
        isGenerating={garage.isGenerating}
        isRaceRunning={ui.isRaceRunning}
        error={garage.error}
        winner={winner}
        onCreateSubmit={handleCreateCar}
        onEditSubmit={handleEditCar}
        onCreateNameChange={(value) => dispatch(setCreateName(value))}
        onCreateColorChange={(value) => dispatch(setCreateColor(value))}
        onEditNameChange={(value) => dispatch(setEditName(value))}
        onEditColorChange={(value) => dispatch(setEditColor(value))}
        onRace={() => void handleRace()}
        onResetRace={() => void handleResetRace()}
        onGenerateCars={() => void handleGenerateCars()}
        onSelectCar={handleSelectCar}
        onDeleteCar={(id) => void handleDeleteCar(id)}
        onStartCar={(id) => void handleStartCar(id)}
        onStopCar={(id) => void handleStopCar(id)}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
      />
    </main>
  );
}

export default GaragePage;
