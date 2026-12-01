import { Skeleton } from '@/components/ui';

export interface AccountingAccountTreeSkeletonProps {
  readonly rows?: number;
}

export function AccountingAccountTreeSkeleton({
  rows = 7,
}: AccountingAccountTreeSkeletonProps) {
  const rowCount = Math.max(1, Math.min(Math.floor(rows), 20));

  return (
    <div
      role="status"
      aria-label="Loading chart of accounts"
      aria-busy="true"
      className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      {Array.from({ length: rowCount }).map((_, index) => {
        const depth = index % 3;

        return (
          <div
            key={index}
            className="flex items-center gap-3"
            style={{ paddingLeft: `${depth * 24}px` }}
          >
            <Skeleton className="h-4 w-4 shrink-0" />
            <Skeleton className="h-8 w-8 shrink-0 rounded-md" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-3 w-2/5" />
              <Skeleton className="h-3 w-1/4" />
            </div>
            <Skeleton className="hidden h-6 w-20 rounded-full sm:block" />
          </div>
        );
      })}

      <span className="sr-only">Loading chart of accounts</span>
    </div>
  );
}