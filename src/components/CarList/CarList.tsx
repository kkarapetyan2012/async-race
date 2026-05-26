import { CarItem } from '@/components';

import type { CarListProps } from '@/types';

function CarList({
  cars,
  engineCars,
  isRaceRunning,
  onSelectCar,
  onDeleteCar,
  onStartCar,
  onStopCar,
}: CarListProps) {
  return (
    <ul className="garage-list">
      {cars.map((car) => (
        <CarItem
          key={car.id}
          car={car}
          engineState={engineCars[car.id]}
          isRaceRunning={isRaceRunning}
          onSelect={onSelectCar}
          onDelete={onDeleteCar}
          onStart={onStartCar}
          onStop={onStopCar}
        />
      ))}
    </ul>
  );
}

export default CarList;
