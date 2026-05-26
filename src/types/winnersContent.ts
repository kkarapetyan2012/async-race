import type { WinnerWithCar, WinnersSortField } from '@/types';

export interface WinnersContentProps {
  winners: WinnerWithCar[];
  totalCount: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  getSortMark: (field: WinnersSortField) => string;
  onSort: (field: WinnersSortField) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}
