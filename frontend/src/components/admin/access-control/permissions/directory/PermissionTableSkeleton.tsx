import {
  Skeleton,
} from '@/components/ui';

export interface PermissionTableSkeletonProps {
  readonly rows?: number;
}

export function PermissionTableSkeleton({
  rows = 5,
}: PermissionTableSkeletonProps) {
  const safeRows = Math.max(1, Math.min(rows, 10));

  return (
    <div
      role="status"
      aria-label="Loading permission directory"
      aria-busy="true"
      className="w-full space-y-3"
    >
      <span className="sr-only">
        Loading permission records. Please wait.
      </span>

      <div className="w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)]">
        <div className="flex items-center gap-4 border-b border-[var(--border-subtle)] bg-[var(--background-subtle)] px-4 py-3">
          {Array.from({ length: 9 }, (_, index) => (
            <Skeleton
              key={index}
              className="h-3 min-w-16 flex-1"
            />
          ))}
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {Array.from({ length: safeRows }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-4 py-4"
            >
              {Array.from({ length: 9 }, (_, cellIndex) => (
                <Skeleton
                  key={cellIndex}
                  className={[
                    'h-4 min-w-12 flex-1',
                    cellIndex === 0 ? 'h-8' : '',
                  ].join(' ')}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}