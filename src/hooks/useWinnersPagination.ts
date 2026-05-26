import { useAppDispatch, setWinnersPage } from '@/state';

interface UseWinnersPaginationParams {
  page: number;
  totalPages: number;
}

export function useWinnersPagination({ page, totalPages }: UseWinnersPaginationParams) {
  const dispatch = useAppDispatch();

  const handlePrevPage = () => {
    if (page > 1) {
      dispatch(setWinnersPage(page - 1));
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      dispatch(setWinnersPage(page + 1));
    }
  };

  return {
    handlePrevPage,
    handleNextPage,
  };
}
