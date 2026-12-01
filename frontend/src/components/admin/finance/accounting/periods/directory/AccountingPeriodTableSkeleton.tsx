import { Skeleton } from '@/components/ui';

export interface AccountingPeriodTableSkeletonProps {
  readonly rows?: number;
}

export function AccountingPeriodTableSkeleton({
  rows = 5,
}: AccountingPeriodTableSkeletonProps) {
  const rowCount = Math.max(1, Math.min(Math.floor(rows), 10));

  return (
    <div className="overflow-hidden rounded-lg border">
      <div className="grid grid-cols-4 gap-4 border-b bg-muted/40 p-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-3 w-20" />
        ))}
      </div>

      {Array.from({ length: rowCount }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-4 gap-4 border-b p-4 last:border-b-0"
        >
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}