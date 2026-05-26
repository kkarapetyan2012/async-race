import { CarIcon, Text } from '@/components';
import { Button } from '@/components/UI';

import type { CarItemProps } from '@/types';

function CarItem({
  car,
  engineState,
  isRaceRunning,
  onSelect,
  onDelete,
  onStart,
  onStop,
}: CarItemProps) {
  const isStarted = engineState?.isStarted ?? false;
  const isDriving = engineState?.isDriving ?? false;
  const progress = engineState?.progress ?? 0;
  const duration = engineState?.duration ?? 0;
  const engineError = engineState?.error;

  return (
    <li className="car-card">
      <div className="car-card__top">
        <h2 className="car-card__name">{car.name}</h2>

        <div className="car-card__actions">
          <Button
            type="button"
            variant="secondary"
            disabled={isRaceRunning}
            onClick={() => onSelect(car.id)}
          >
            Select
          </Button>

          <Button
            type="button"
            variant="danger"
            disabled={isRaceRunning}
            onClick={() => onDelete(car.id)}
          >
            Delete
          </Button>

          <Button
            type="button"
            disabled={isStarted || isRaceRunning}
            onClick={() => onStart(car.id)}
          >
            Start
          </Button>

          <Button
            type="button"
            variant="secondary"
            disabled={!isStarted && !isDriving && !isRaceRunning}
            onClick={() => onStop(car.id)}
          >
            Stop
          </Button>
        </div>
      </div>

      <div className="car-track">
        <div
          className="car-track__car"
          style={{
            left: `calc(${progress}% - ${progress * 0.9}px)`,
            transitionDuration: progress === 0 ? '0ms' : `${duration}ms`,
            transitionProperty: 'left',
            transitionTimingFunction: 'linear',
          }}
        >
          <CarIcon color={car.color} />
        </div>

        <span className="car-track__finish">🏁</span>
      </div>

      {isDriving && <Text as="p" text="Driving..." />}

      {engineError && <Text as="p" className="car-card__error" text={engineError} />}
    </li>
  );
}

export default CarItem;
