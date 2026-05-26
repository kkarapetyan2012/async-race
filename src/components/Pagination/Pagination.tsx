import { Button } from '@/components/UI';

interface PaginationProps {
  page: number;
  totalPages: number;
  isDisabled?: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
}

function Pagination({
  page,
  totalPages,
  isDisabled = false,
  onPrevPage,
  onNextPage,
}: PaginationProps) {
  return (
    <section className="garage-panel">
      <div className="car-card__actions">
        <Button
          type="button"
          variant="secondary"
          disabled={page <= 1 || isDisabled}
          onClick={onPrevPage}
        >
          Previous
        </Button>

        <strong>
          Page {page} / {totalPages || 1}
        </strong>

        <Button
          type="button"
          variant="secondary"
          disabled={page >= totalPages || isDisabled}
          onClick={onNextPage}
        >
          Next
        </Button>
      </div>
    </section>
  );
}

export default Pagination;
