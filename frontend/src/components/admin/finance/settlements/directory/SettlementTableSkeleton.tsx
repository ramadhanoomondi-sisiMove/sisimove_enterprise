
import { Skeleton } from '@/components/ui';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Table Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present a loading placeholder matching the directory table.
//
// Architecture:
// - Presentation only.
// - Uses the shared Skeleton primitive.
// -----------------------------------------------------------------------------

export interface SettlementTableSkeletonProps {
  readonly rows?: number;
  readonly className?: string;
}

export function SettlementTableSkeleton({
  rows = 6,
  className,
}: SettlementTableSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading settlement records"
      aria-busy="true"
      className={[
        'overflow-hidden rounded-[var(--radius-lg)]',
        'border border-[var(--border)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex min-w-[900px] gap-4 border-b border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3">
        {[24, 16, 20, 10, 18, 20].map((width, index) => (
          <Skeleton
            key={index}
            className="h-3"
            style={{ width: `${width}%` }}
          />
        ))}
      </div>

      <div className="divide-y divide-[var(--border-subtle)]">
        {Array.from(
          { length: Math.max(0, rows) },
          (_, index) => (
            <div
              key={index}
              className="flex min-w-[900px] items-center gap-4 px-4 py-4"
            >
              <div className="w-[24%]">
                <Skeleton className="h-4 w-3/4" />
              </div>

              <div className="w-[16%]">
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>

              <div className="w-[20%]">
                <Skeleton className="ml-auto h-4 w-24" />
              </div>

              <div className="w-[10%]">
                <Skeleton className="ml-auto h-4 w-8" />
              </div>

              <div className="w-[18%]">
                <Skeleton className="ml-auto h-4 w-24" />
              </div>

              <div className="w-[20%]">
                <Skeleton className="h-4 w-28" />
              </div>
            </div>
          ),
        )}
      </div>

      <span className="sr-only">Loading settlements</span>
    </div>
  );
}
