import { Button } from '@/components/UI';

import type { GarageControlsProps } from '@/types';

function GarageControls({
  carsCount,
  isRaceRunning,
  isGenerating,
  onRace,
  onResetRace,
  onGenerateCars,
}: GarageControlsProps) {
  return (
    <section className="garage-panel">
      <div className="car-card__actions">
        <Button type="button" disabled={isRaceRunning || carsCount === 0} onClick={onRace}>
          {isRaceRunning ? 'Racing...' : 'Race'}
        </Button>

        <Button type="button" variant="secondary" onClick={onResetRace}>
          Reset
        </Button>

        <Button
          type="button"
          variant="secondary"
          disabled={isGenerating || isRaceRunning}
          onClick={onGenerateCars}
        >
          {isGenerating ? 'Generating...' : 'Generate 100 cars'}
        </Button>
      </div>
    </section>
  );
}

export default GarageControls;
