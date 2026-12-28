
import { Skeleton } from '@/components/ui/skeleton';

export interface JourneyActivitySkeletonProps {
  readonly items?: number;
}

export function JourneyActivitySkeleton({
  items = 5,
}: JourneyActivitySkeletonProps) {
  return (
    <div
      className="relative space-y-0"
      aria-label="Loading journey activity"
      aria-busy="true"
      role="status"
    >
      {Array.from({ length: Math.max(1, items) }, (_, index) => (
        <div
          key={index}
          className="relative flex gap-4 pb-7 last:pb-0"
        >
          {index !== items - 1 && (
            <span
              className="absolute left-[15px] top-9 h-[calc(100%-1rem)] w-px bg-[var(--border)]"
              aria-hidden="true"
            />
          )}

          <Skeleton className="relative z-10 size-8 shrink-0 rounded-full" />

          <div className="min-w-0 flex-1 space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>

            <Skeleton className="h-3 w-full max-w-lg" />
            <Skeleton className="h-3 w-3/4 max-w-md" />

            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default JourneyActivitySkeleton;
