
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Pagination
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Navigate between recovery directory pages.
// - Allow the administrator to change page size.
// - Display current page and total record information.
// - Delegate pagination state to the parent filter hook.
//
// -----------------------------------------------------------------------------

import {
  Button,
  Select,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryPaginationProps {
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
  readonly hasPreviousPage: boolean;
  readonly hasNextPage: boolean;
  readonly onPageChange: (page: number) => void;
  readonly onPageSizeChange: (pageSize: number) => void;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const PAGE_SIZE_OPTIONS = [
  { label: '10 per page', value: '10' },
  { label: '25 per page', value: '25' },
  { label: '50 per page', value: '50' },
  { label: '100 per page', value: '100' },
];

// -----------------------------------------------------------------------------
// Recovery Pagination
// -----------------------------------------------------------------------------

export function RecoveryPagination({
  page,
  pageSize,
  totalItems,
  totalPages,
  hasPreviousPage,
  hasNextPage,
  onPageChange,
  onPageSizeChange,
  className,
}: RecoveryPaginationProps) {
  if (totalItems === 0) {
    return null;
  }

  const startItem = ((page - 1) * pageSize) + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <nav
      className={[
        'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Recovery directory pagination"
    >
      {/* Record Summary */}

      <div className="text-sm text-[var(--foreground-muted)]">
        Showing{' '}
        <span className="font-medium text-[var(--foreground)]">
          {startItem.toLocaleString('en-KE')}
        </span>
        {' '}to{' '}
        <span className="font-medium text-[var(--foreground)]">
          {endItem.toLocaleString('en-KE')}
        </span>
        {' '}of{' '}
        <span className="font-medium text-[var(--foreground)]">
          {totalItems.toLocaleString('en-KE')}
        </span>
        {' '}recoveries
      </div>

      {/* Pagination Controls */}

      <div className="flex flex-wrap items-center gap-3">

        <div className="w-36">
          <Select
            id="recovery-page-size"
            value={String(pageSize)}
            options={PAGE_SIZE_OPTIONS}
            onChange={(event) => {
              onPageSizeChange(Number(event.target.value));
            }}
            aria-label="Records per page"
            fullWidth
          />
        </div>

        <div className="flex items-center gap-2">

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={!hasPreviousPage}
          >
            Previous
          </Button>

          <span
            className="min-w-20 text-center text-sm tabular-nums text-[var(--foreground-secondary)]"
            aria-live="polite"
          >
            Page {page} of {totalPages}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={!hasNextPage}
          >
            Next
          </Button>

        </div>
      </div>
    </nav>
  );
}
