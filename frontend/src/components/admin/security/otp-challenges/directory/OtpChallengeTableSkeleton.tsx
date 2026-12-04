
export interface OtpChallengeTableSkeletonProps {
  readonly rows?: number;
  readonly className?: string;
}

export function OtpChallengeTableSkeleton({
  rows = 6,
  className,
}: OtpChallengeTableSkeletonProps) {
  return (
    <div
      className={className}
      aria-label="Loading OTP challenge records"
      aria-busy="true"
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
        <div className="flex gap-4 border-b border-[var(--border)] bg-[var(--background-muted)] px-4 py-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="h-3 flex-1 animate-pulse rounded bg-[var(--border)]"
            />
          ))}
        </div>

        <div className="divide-y divide-[var(--border)]">
          {Array.from({ length: rows }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-4 py-5"
            >
              {Array.from({ length: 8 }, (_, cellIndex) => (
                <div
                  key={cellIndex}
                  className="h-4 flex-1 animate-pulse rounded bg-[var(--background-muted)]"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
