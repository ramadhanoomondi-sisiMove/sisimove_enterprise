import { Button, Select } from '@/components/ui';

export interface SessionPaginationProps {
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly onPageChange: (page: number) => void;
  readonly onPageSizeChange: (pageSize: number) => void;
}

const PAGE_SIZE_OPTIONS = [
  { value: '10', label: '10 per page' },
  { value: '25', label: '25 per page' },
  { value: '50', label: '50 per page' },
];

export function SessionPagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}: SessionPaginationProps) {
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize),
  );

  const startItem =
    totalItems === 0 ? 0 : (page - 1) * pageSize + 1;

  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm text-[var(--foreground-muted)]">
          Showing {startItem}–{endItem} of {totalItems}
        </p>

        <div className="w-36">
          <Select
            aria-label="Page size"
            value={String(pageSize)}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            options={PAGE_SIZE_OPTIONS}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>

        <span className="min-w-20 text-center text-sm text-[var(--foreground-secondary)]">
          Page {page} of {totalPages}
        </span>

        <Button
          size="sm"
          variant="outline"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}