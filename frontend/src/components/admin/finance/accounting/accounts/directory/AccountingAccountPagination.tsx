import { Button } from '@/components/ui';

export interface AccountingAccountPaginationProps {
  readonly page: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly pageSize: number;
  readonly onPageChange: (page: number) => void;
  readonly disabled?: boolean;
}

export function AccountingAccountPagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  disabled = false,
}: AccountingAccountPaginationProps) {
  const safeTotalPages = Math.max(0, totalPages);
  const safePage = safeTotalPages > 0
    ? Math.min(Math.max(1, page), safeTotalPages)
    : 0;

  const startItem = safePage === 0
    ? 0
    : (safePage - 1) * pageSize + 1;

  const endItem = safePage === 0
    ? 0
    : Math.min(safePage * pageSize, totalItems);

  if (safeTotalPages <= 1) {
    return (
      <div className="text-sm text-[var(--foreground-secondary)]">
        {totalItems === 0
          ? 'No accounts to display'
          : `Showing ${startItem || 1}–${endItem || totalItems} of ${totalItems} accounts`}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[var(--foreground-secondary)]">
        Showing {startItem}–{endItem} of {totalItems} accounts
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
        >
          Previous
        </Button>

        <span className="min-w-20 text-center text-sm text-[var(--foreground)]">
          Page {safePage} of {safeTotalPages}
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={disabled || safePage >= safeTotalPages}
          onClick={() => onPageChange(safePage + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}