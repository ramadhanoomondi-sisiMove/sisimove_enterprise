
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Event Pagination
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the current pagination position.
// - Display the total number of audit events.
// - Allow navigation to the previous and next pages.
// - Allow changing the page size.
// - Enforce the backend maximum page size of 100.
// - Keep pagination state controlled by the parent component.
//
// This component does not:
// - Fetch audit events.
// - Maintain independent pagination state.
// - Modify filters or query parameters.
//
// -----------------------------------------------------------------------------

import type { ChangeEvent } from 'react';

import { Button, Select } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_PAGE_SIZE_OPTIONS = [25, 50, 100] as const;

const MIN_PAGE = 1;
const MAX_PAGE_SIZE = 100;

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface AdminAuditEventPaginationProps {
  /** Current page number. */
  page: number;

  /** Number of events displayed per page. */
  pageSize: number;

  /** Total number of matching events. */
  total: number;

  /** Called when the requested page changes. */
  onPageChange: (page: number) => void;

  /** Called when the page size changes. */
  onPageSizeChange: (pageSize: number) => void;

  /** Disables all pagination controls. */
  disabled?: boolean;

  /** Optional additional CSS classes. */
  className?: string;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function getTotalPages(total: number, pageSize: number): number {
  if (total <= 0 || pageSize <= 0) {
    return 1;
  }

  return Math.max(1, Math.ceil(total / pageSize));
}

function getPageSizeOptions(currentPageSize: number): number[] {
  const options = new Set<number>(DEFAULT_PAGE_SIZE_OPTIONS);

  // Preserve an existing valid page size if it is not one of the defaults.
  if (
    Number.isInteger(currentPageSize) &&
    currentPageSize >= 1 &&
    currentPageSize <= MAX_PAGE_SIZE
  ) {
    options.add(currentPageSize);
  }

  return Array.from(options).sort((a, b) => a - b);
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function AdminAuditEventPagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  disabled = false,
  className,
}: AdminAuditEventPaginationProps) {
  const safePage = Math.max(
    MIN_PAGE,
    Number.isInteger(page) ? page : MIN_PAGE,
  );

  const safePageSize =
    Number.isInteger(pageSize) &&
    pageSize >= 1 &&
    pageSize <= MAX_PAGE_SIZE
      ? pageSize
      : DEFAULT_PAGE_SIZE_OPTIONS[0];

  const safeTotal = Math.max(
    0,
    Number.isFinite(total) ? total : 0,
  );

  const totalPages = getTotalPages(safeTotal, safePageSize);

  const currentPage = Math.min(safePage, totalPages);

  const startItem =
    safeTotal === 0
      ? 0
      : (currentPage - 1) * safePageSize + 1;

  const endItem = Math.min(
    currentPage * safePageSize,
    safeTotal,
  );

  const isFirstPage = currentPage <= MIN_PAGE;
  const isLastPage = currentPage >= totalPages;

  const pageSizeOptions = getPageSizeOptions(safePageSize);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handlePreviousPage = () => {
    if (disabled || isFirstPage) {
      return;
    }

    onPageChange(currentPage - 1);
  };

  const handleNextPage = () => {
    if (disabled || isLastPage) {
      return;
    }

    onPageChange(currentPage + 1);
  };

  const handlePageSizeChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    const nextPageSize = Number(event.target.value);

    if (
      disabled ||
      !Number.isInteger(nextPageSize) ||
      nextPageSize < 1 ||
      nextPageSize > MAX_PAGE_SIZE ||
      nextPageSize === safePageSize
    ) {
      return;
    }

    onPageSizeChange(nextPageSize);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <nav
      aria-label="Audit event pagination"
      className={cn(
        'flex flex-col gap-4 border-t border-[var(--border)] py-4',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Results summary                                                    */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span className="text-[var(--foreground-secondary)]">
          Showing
        </span>

        <span className="font-medium tabular-nums text-[var(--foreground)]">
          {startItem.toLocaleString('en-KE')}
          {'–'}
          {endItem.toLocaleString('en-KE')}
        </span>

        <span className="text-[var(--foreground-secondary)]">
          of
        </span>

        <span className="font-medium tabular-nums text-[var(--foreground)]">
          {safeTotal.toLocaleString('en-KE')}
        </span>

        <span className="text-[var(--foreground-secondary)]">
          audit events
        </span>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Pagination controls                                                */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex flex-wrap items-center gap-3">
        {/* Page size */}

        <div className="flex items-center gap-2">
          <label
            htmlFor="admin-audit-event-page-size"
            className="whitespace-nowrap text-sm text-[var(--foreground-secondary)]"
          >
            Rows per page
          </label>

          <Select
            id="admin-audit-event-page-size"
            value={String(safePageSize)}
            onChange={handlePageSizeChange}
            disabled={disabled}
            className="w-[76px]"
            options={pageSizeOptions.map((option) => ({
              label: String(option),
              value: String(option),
            }))}
          />
        </div>

        {/* Page position */}

        <span
          className="whitespace-nowrap text-sm tabular-nums text-[var(--foreground-secondary)]"
          aria-live="polite"
        >
          Page {currentPage.toLocaleString('en-KE')} of{' '}
          {totalPages.toLocaleString('en-KE')}
        </span>

        {/* Navigation */}

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePreviousPage}
            disabled={disabled || isFirstPage}
            aria-label="Go to previous page"
          >
            Previous
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleNextPage}
            disabled={disabled || isLastPage}
            aria-label="Go to next page"
          >
            Next
          </Button>
        </div>
      </div>
    </nav>
  );
}

export default AdminAuditEventPagination;
