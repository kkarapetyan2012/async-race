import { useEffect } from 'react';

import { WINNERS_LIMIT } from '@/constants';
import { fetchWinners, setWinnersSort, useAppDispatch, useAppSelector } from '@/state';

import type { WinnersSortField } from '@/types';

export function useWinnersData() {
  const dispatch = useAppDispatch();
  const winnersState = useAppSelector((state) => state.winners);

  const { page, sort, order, totalCount } = winnersState;
  const totalPages = Math.ceil(totalCount / WINNERS_LIMIT);

  useEffect(() => {
    void dispatch(fetchWinners({ page, sort, order }));
  }, [dispatch, page, sort, order]);

  const handleSort = (field: WinnersSortField) => {
    dispatch(setWinnersSort(field));
  };

  const getSortMark = (field: WinnersSortField) => {
    if (sort !== field) return '';

    return order === 'ASC' ? ' ↑' : ' ↓';
  };

  return {
    winnersState,
    totalPages,
    handleSort,
    getSortMark,
  };
}
