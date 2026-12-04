export interface SessionTableSkeletonProps {
  readonly rows?: number;
}

export function SessionTableSkeleton({
  rows = 6,
}: SessionTableSkeletonProps) {
  return (
    <div
      aria-label="Loading sessions"
      aria-busy="true"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex gap-6 border-b border-[var(--border)] bg-[var(--background-subtle)] px-4 py-4">
        {['Session', 'Identity', 'Device', 'Location', 'Activity', 'Actions'].map(
          (item) => (
            <div
              key={item}
              className="h-3 w-24 shrink-0 animate-pulse rounded bg-[var(--background-muted)]"
            />
          ),
        )}
      </div>

      <div className="divide-y divide-[var(--border-subtle)]">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="flex items-center gap-6 px-4 py-5"
          >
            {[120, 140, 110, 130, 150, 90].map((width, cellIndex) => (
              <div
                key={cellIndex}
                className="h-4 shrink-0 animate-pulse rounded bg-[var(--background-muted)]"
                style={{ width }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}