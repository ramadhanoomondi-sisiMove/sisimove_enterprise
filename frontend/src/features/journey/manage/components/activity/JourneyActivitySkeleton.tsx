
'use client';

export interface JourneyActivitySkeletonProps {
  readonly items?: number;
  readonly className?: string;
}

export function JourneyActivitySkeleton({
  items = 4,
  className,
}: JourneyActivitySkeletonProps) {
  const safeItems = Number.isFinite(items)
    ? Math.min(10, Math.max(1, Math.floor(items)))
    : 4;

  return (
    <div
      role="status"
      aria-label="Loading journey activity"
      aria-busy="true"
      className={[
        'flex flex-col',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {Array.from({ length: safeItems }, (_, index) => (
        <div
          key={index}
          className="relative flex gap-4"
        >
          <div className="relative flex w-5 shrink-0 justify-center">
            <span className="mt-1.5 h-2.5 w-2.5 animate-pulse rounded-full bg-muted" />

            {index < safeItems - 1 && (
              <span className="absolute top-5 bottom-0 w-px bg-border" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-3 pb-6">
            <div className="flex items-center justify-between gap-3">
              <div className="h-4 w-40 animate-pulse rounded bg-muted" />
              <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            </div>

            <div className="h-3 w-full max-w-md animate-pulse rounded bg-muted" />

            <div className="h-3 w-28 animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}

      <span className="sr-only">Loading activity timeline...</span>
    </div>
  );
}
