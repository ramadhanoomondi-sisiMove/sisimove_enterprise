
import {
  Button,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Pagination
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display current page and result count.
// - Delegate page navigation to the directory.
//
// Architecture:
// - Controlled component.
// - Does not calculate or fetch pages.
// -----------------------------------------------------------------------------

export interface SettlementPaginationProps {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly pageSize: number;
  readonly onPageChange: (page: number) => void;
  readonly className?: string;
}

export function SettlementPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  className,
}: SettlementPaginationProps) {
  if (totalItems === 0) {
    return null;
  }

  const firstItem = ((currentPage - 1) * pageSize) + 1;
  const lastItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <nav
      aria-label="Settlement directory pagination"
      className={[
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      ].filter(Boolean).join(' ')}
    >
      <p className="text-sm text-[var(--foreground-secondary)]">
        Showing{' '}
        <span className="font-medium tabular-nums text-[var(--foreground)]">
          {firstItem.toLocaleString()}–{lastItem.toLocaleString()}
        </span>{' '}
        of{' '}
        <span className="font-medium tabular-nums text-[var(--foreground)]">
          {totalItems.toLocaleString()}
        </span>{' '}
        settlements
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </Button>

        <span
          aria-live="polite"
          className="min-w-24 text-center text-sm tabular-nums text-[var(--foreground-secondary)]"
        >
          Page {currentPage} of {totalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}
