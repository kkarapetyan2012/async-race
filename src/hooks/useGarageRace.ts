import { useState } from 'react';

import { saveWinner } from '@/api';
import { MILLISECONDS_IN_SECOND } from '@/constants';
import {
  useAppDispatch,
  resetCarProgress,
  resetManyCarsProgress,
  driveStartedCar,
  startCarEngine,
  stopCarEngine,
  setRaceRunning,
  store,
} from '@/state';

import type { Car, WinnerBanner } from '@/types';

export function useGarageRace(cars: Car[], page: number) {
  const dispatch = useAppDispatch();
  const [winner, setWinner] = useState<WinnerBanner | null>(null);

  const handleStartCar = async (id: number) => {
    const startResult = await dispatch(startCarEngine(id));

    if (startCarEngine.fulfilled.match(startResult)) {
      void dispatch(driveStartedCar(id));
    }
  };

  const handleStopCar = async (id: number) => {
    dispatch(resetCarProgress(id));

    await dispatch(stopCarEngine(id));

    dispatch(resetCarProgress(id));
  };

  const handleRace = async () => {
    const racePage = page;

    setWinner(null);
    dispatch(setRaceRunning(true));

    const racePromises = cars.map(async (car) => {
      const startResult = await dispatch(startCarEngine(car.id));

      if (!startCarEngine.fulfilled.match(startResult)) {
        throw new Error('Start failed');
      }

      const driveResult = await dispatch(driveStartedCar(car.id));

      if (!driveStartedCar.fulfilled.match(driveResult)) {
        throw new Error('Drive failed');
      }

      const engineState = store.getState().engine.cars[car.id];

      if (engineState?.isStopped) {
        throw new Error('Car was stopped');
      }

      return {
        car,
        time: startResult.payload.duration / MILLISECONDS_IN_SECOND,
      };
    });

    try {
      const raceWinner = await Promise.any(racePromises);
      const winnerTime = Number(raceWinner.time.toFixed(2));

      if (racePage !== page) {
        return;
      }

      setWinner({
        name: raceWinner.car.name,
        time: winnerTime,
      });

      await saveWinner({
        id: raceWinner.car.id,
        time: winnerTime,
      });
    } catch {
      setWinner(null);
    } finally {
      dispatch(setRaceRunning(false));
    }
  };

  const handleResetRace = async () => {
    setWinner(null);
    dispatch(setRaceRunning(false));

    const carIds = cars.map((car) => car.id);

    dispatch(resetManyCarsProgress(carIds));

    await Promise.allSettled(carIds.map((carId) => dispatch(stopCarEngine(carId))));

    dispatch(resetManyCarsProgress(carIds));
  };

  return {
    winner,
    handleStartCar,
    handleStopCar,
    handleRace,
    handleResetRace,
  };
}
