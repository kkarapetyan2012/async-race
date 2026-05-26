import { CAR_NAME_MAX_LENGTH, GARAGE_LIMIT } from '@/constants';
import type { GarageContentProps } from '@/types';

import {
  CarForm,
  CarList,
  EmptyMessage,
  ErrorMessage,
  GarageControls,
  LoadingMessage,
  PageTitle,
  Pagination,
  WinnerBanner,
} from '@/components';

function GarageContent({
  cars,
  engineCars,
  totalCount,
  page,
  totalPages,
  selectedCarId,
  createName,
  createColor,
  editName,
  editColor,
  isLoading,
  isGenerating,
  isRaceRunning,
  error,
  winner,
  onCreateSubmit,
  onEditSubmit,
  onCreateNameChange,
  onCreateColorChange,
  onEditNameChange,
  onEditColorChange,
  onRace,
  onResetRace,
  onGenerateCars,
  onSelectCar,
  onDeleteCar,
  onStartCar,
  onStopCar,
  onPrevPage,
  onNextPage,
}: GarageContentProps) {
  return (
    <div className="container garage-layout">
      <PageTitle as="h1" className="page-title" text="Garage" count={totalCount} />

      {winner && <WinnerBanner name={winner.name} time={winner.time} />}

      <section className="garage-panel">
        <PageTitle as="h2" className="garage-panel__title" text="Create car" />

        <CarForm
          name={createName}
          color={createColor}
          buttonText="Create"
          placeholder="Car name"
          isDisabled={isRaceRunning}
          maxLength={CAR_NAME_MAX_LENGTH}
          onSubmit={onCreateSubmit}
          onNameChange={onCreateNameChange}
          onColorChange={onCreateColorChange}
        />
      </section>

      <section className="garage-panel">
        <PageTitle as="h2" className="garage-panel__title" text="Edit car" />

        <CarForm
          name={editName}
          color={editColor}
          buttonText="Update"
          placeholder="Select a car first"
          isDisabled={!selectedCarId || isRaceRunning}
          maxLength={CAR_NAME_MAX_LENGTH}
          onSubmit={onEditSubmit}
          onNameChange={onEditNameChange}
          onColorChange={onEditColorChange}
        />
      </section>

      <GarageControls
        carsCount={cars.length}
        isRaceRunning={isRaceRunning}
        isGenerating={isGenerating}
        onRace={onRace}
        onResetRace={onResetRace}
        onGenerateCars={onGenerateCars}
      />

      <LoadingMessage isLoading={isLoading} text="Loading cars..." />

      <ErrorMessage error={error} isVisible={Boolean(error)} />

      <EmptyMessage
        isVisible={!isLoading && cars.length === 0}
        text="No cars in garage."
        className="empty-message"
      />

      {!!cars.length && (
        <CarList
          cars={cars}
          engineCars={engineCars}
          isRaceRunning={isRaceRunning}
          onSelectCar={onSelectCar}
          onDeleteCar={onDeleteCar}
          onStartCar={onStartCar}
          onStopCar={onStopCar}
        />
      )}

      {totalCount > GARAGE_LIMIT && (
        <Pagination
          page={page}
          totalPages={totalPages}
          isDisabled={isRaceRunning}
          onPrevPage={onPrevPage}
          onNextPage={onNextPage}
        />
      )}
    </div>
  );
}

export default GarageContent;
