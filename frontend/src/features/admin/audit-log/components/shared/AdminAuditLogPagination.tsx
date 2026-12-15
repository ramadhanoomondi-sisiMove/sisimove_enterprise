// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Pagination
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display pagination information.
// - Allow navigation between result pages.
// - Disable navigation when a boundary is reached.
// - Remain independent of API requests and query state.
//
// -----------------------------------------------------------------------------

import { Button } from '@/components/ui';

export interface AdminAuditLogPaginationProps {
  readonly page: number;
  readonly pageSize: number;
  readonly total: number;
  readonly onPageChange: (page: number) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

export function AdminAuditLogPagination({
  page,
  pageSize,
  total,
  onPageChange,
  disabled = false,
  className,
}: AdminAuditLogPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const safePage = Math.min(
    Math.max(1, page),
    totalPages,
  );

  const start = total === 0
    ? 0
    : (safePage - 1) * pageSize + 1;

  const end = Math.min(safePage * pageSize, total);

  const canGoPrevious = safePage > 1 && !disabled;
  const canGoNext = safePage < totalPages && !disabled;

  return (
    <nav
      aria-label="Audit event pagination"
      className={[
        'flex flex-col gap-3',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <p
        className="text-sm text-[var(--foreground-muted)]"
        aria-live="polite"
      >
        Showing {start}–{end} of {total} events
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canGoPrevious}
          onClick={() => onPageChange(safePage - 1)}
        >
          Previous
        </Button>

        <span
          className="min-w-20 text-center text-sm text-[var(--foreground-secondary)]"
          aria-current="page"
        >
          Page {safePage} of {totalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canGoNext}
          onClick={() => onPageChange(safePage + 1)}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}