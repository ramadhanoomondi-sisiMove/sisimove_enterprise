import { Skeleton } from '@/components/ui';

export interface AccountingAccountTableSkeletonProps {
  readonly rows?: number;
}

export function AccountingAccountTableSkeleton({
  rows = 6,
}: AccountingAccountTableSkeletonProps) {
  const rowCount = Math.max(1, Math.min(Math.floor(rows), 12));

  return (
    <div
      role="status"
      aria-label="Loading accounting accounts"
      aria-busy="true"
      className="w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]"
    >
      <div className="hidden grid-cols-5 gap-4 border-b border-[var(--border)] bg-[var(--background-subtle)] px-4 py-3 md:grid">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-3 w-20" />
        ))}
      </div>

      <div className="divide-y divide-[var(--border)]">
        {Array.from({ length: rowCount }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-1 gap-3 px-4 py-4 md:grid-cols-5 md:items-center"
          >
            <div className="space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-28 md:hidden" />
            </div>
            <Skeleton className="hidden h-3 w-32 md:block" />
            <Skeleton className="hidden h-6 w-20 rounded-full md:block" />
            <Skeleton className="hidden h-6 w-20 rounded-full md:block" />
            <Skeleton className="h-4 w-16 justify-self-end" />
          </div>
        ))}
      </div>

      <span className="sr-only">Loading accounting accounts</span>
    </div>
  );
}