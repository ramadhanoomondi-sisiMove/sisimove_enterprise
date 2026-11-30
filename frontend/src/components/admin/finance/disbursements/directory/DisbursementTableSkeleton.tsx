interface DisbursementTableSkeletonProps {
  readonly rows?: number;
}

export function DisbursementTableSkeleton({
  rows = 6,
}: DisbursementTableSkeletonProps) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <div className="grid grid-cols-6 gap-4 border-b bg-muted/50 px-4 py-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-4 animate-pulse rounded bg-muted"
          />
        ))}
      </div>

      <div className="divide-y">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-6 items-center gap-4 px-4 py-5"
          >
            {Array.from({ length: 6 }).map((_, columnIndex) => (
              <div
                key={columnIndex}
                className="h-5 animate-pulse rounded bg-muted"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}