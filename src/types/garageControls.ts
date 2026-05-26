export interface GarageControlsProps {
  carsCount: number;
  isRaceRunning: boolean;
  isGenerating: boolean;
  onRace: () => void;
  onResetRace: () => void;
  onGenerateCars: () => void;
}
