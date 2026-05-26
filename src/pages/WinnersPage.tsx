import { WinnersContent } from '@/components';
import { useWinnersData } from '@/hooks/useWinnersData';
import { useWinnersPagination } from '@/hooks/useWinnersPagination';

import './WinnersPage.css';

function WinnersPage() {
  const { winnersState, totalPages, handleSort, getSortMark } = useWinnersData();

  const { winners, totalCount, page, isLoading, error } = winnersState;

  const { handlePrevPage, handleNextPage } = useWinnersPagination({
    page,
    totalPages,
  });

  return (
    <main className="page">
      <WinnersContent
        winners={winners}
        totalCount={totalCount}
        page={page}
        totalPages={totalPages}
        isLoading={isLoading}
        error={error}
        getSortMark={getSortMark}
        onSort={handleSort}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
      />
    </main>
  );
}

export default WinnersPage;
