
export interface AuthenticationTableSkeletonProps {
  readonly rows?: number;
}

export function AuthenticationTableSkeleton({
  rows = 5,
}: AuthenticationTableSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading authentication records"
      className="overflow-hidden rounded-lg border border-border"
    >
      <div className="border-b border-border bg-muted/50 px-4 py-3">
        <div className="h-4 w-48 animate-pulse rounded bg-muted" />
      </div>

      <div className="divide-y divide-border">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="grid grid-cols-4 gap-4 px-4 py-5 md:grid-cols-8"
          >
            {Array.from({ length: 8 }, (_, cellIndex) => (
              <div
                key={cellIndex}
                className="h-4 animate-pulse rounded bg-muted"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
