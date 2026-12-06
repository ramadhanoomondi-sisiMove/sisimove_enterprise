'use client';

import { Button } from '@/components/ui';

export interface IdentityPaginationProps {
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
  readonly onPageChange: (page: number) => void;
  readonly disabled?: boolean;
}

export function IdentityPagination({
  page,
  pageSize,
  totalItems,
  totalPages,
  onPageChange,
  disabled = false,
}: IdentityPaginationProps) {
  if (totalItems === 0 || totalPages === 0) {
    return null;
  }

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[var(--foreground-secondary)]">
        Showing{' '}
        <span className="font-medium text-[var(--foreground)]">
          {startItem.toLocaleString()}–{endItem.toLocaleString()}
        </span>{' '}
        of{' '}
        <span className="font-medium text-[var(--foreground)]">
          {totalItems.toLocaleString()}
        </span>
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>

        <span className="min-w-24 text-center text-sm text-[var(--foreground-secondary)]">
          Page {page} of {totalPages}
        </span>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}