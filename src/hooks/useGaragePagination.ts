import { useAppDispatch, setGaragePage } from '@/state';

interface UseGaragePaginationParams {
  page: number;
  totalPages: number;
}

export function useGaragePagination({ page, totalPages }: UseGaragePaginationParams) {
  const dispatch = useAppDispatch();

  const handlePrevPage = () => {
    if (page > 1) {
      dispatch(setGaragePage(page - 1));
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      dispatch(setGaragePage(page + 1));
    }
  };

  return {
    handlePrevPage,
    handleNextPage,
  };
}
