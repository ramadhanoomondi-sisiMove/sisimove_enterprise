import { Button } from '@/components/ui';

export interface DevicePaginationProps {
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly onPageChange: (page: number) => void;
  readonly onPageSizeChange: (pageSize: number) => void;
}

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function DevicePagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}: DevicePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const safePage = Math.min(Math.max(page, 1), totalPages);

  const startItem =
    totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;

  const endItem = Math.min(safePage * pageSize, totalItems);

  return (
    <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-[var(--foreground-muted)]">
          Showing{' '}
          <span className="font-medium text-[var(--foreground)]">
            {startItem}–{endItem}
          </span>{' '}
          of{' '}
          <span className="font-medium text-[var(--foreground)]">
            {totalItems}
          </span>{' '}
          devices
        </p>

        <label className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)]">
          Rows

          <select
            value={pageSize}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            className="min-h-9 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)]"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option
                key={size}
                value={size}
              >
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
        >
          Previous
        </Button>

        <span className="min-w-20 text-center text-sm tabular-nums text-[var(--foreground-secondary)]">
          Page {safePage} of {totalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}