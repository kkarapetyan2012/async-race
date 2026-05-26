import {
  EmptyMessage,
  ErrorMessage,
  LoadingMessage,
  PageTitle,
  Pagination,
  WinnersTable,
} from '@/components';
import { WINNERS_LIMIT } from '@/constants';

import type { WinnersContentProps } from '@/types';

function WinnersContent({
  winners,
  totalCount,
  page,
  totalPages,
  isLoading,
  error,
  getSortMark,
  onSort,
  onPrevPage,
  onNextPage,
}: WinnersContentProps) {
  const isEmpty = winners.length === 0;

  return (
    <div className="container">
      <PageTitle as="h1" className="page-title" text="Winners" count={totalCount} />

      <LoadingMessage isLoading={isLoading} text="Loading winners..." />

      <ErrorMessage error={error} isVisible={Boolean(error) && isEmpty} />

      <EmptyMessage
        isVisible={!isLoading && isEmpty}
        text="No winners yet."
        className="winners-empty"
      />

      {winners.length > 0 && (
        <section className="winners-panel">
          <WinnersTable winners={winners} page={page} getSortMark={getSortMark} onSort={onSort} />

          {totalCount > WINNERS_LIMIT && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPrevPage={onPrevPage}
              onNextPage={onNextPage}
            />
          )}
        </section>
      )}
    </div>
  );
}

export default WinnersContent;
