
import type { HTMLAttributes } from 'react';

export interface JourneyBookingSkeletonProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly count?: number;
}

function SkeletonLine({
  className,
}: {
  readonly className: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={[
        'animate-pulse rounded-md bg-[var(--muted)]',
        className,
      ].join(' ')}
    />
  );
}

function BookingSkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className={[
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--card)] p-4 shadow-sm sm:p-5',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <SkeletonLine className="h-3 w-28" />
          <SkeletonLine className="h-4 w-40 max-w-full" />
        </div>

        <SkeletonLine className="h-6 w-24 rounded-full" />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div className="space-y-2">
          <SkeletonLine className="h-3 w-14" />
          <SkeletonLine className="h-4 w-32 max-w-full" />
        </div>

        <SkeletonLine className="hidden size-5 rounded-full sm:block" />

        <div className="space-y-2 sm:text-right">
          <SkeletonLine className="h-3 w-20 sm:ml-auto" />
          <SkeletonLine className="h-4 w-32 max-w-full sm:ml-auto" />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
        <div className="space-y-2">
          <SkeletonLine className="h-3 w-16" />
          <SkeletonLine className="h-4 w-36 max-w-full" />
        </div>

        <SkeletonLine className="h-6 w-20 rounded-full" />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
        <SkeletonLine className="h-6 w-28 rounded-full" />

        <div className="space-y-2">
          <SkeletonLine className="ml-auto h-3 w-20" />
          <SkeletonLine className="h-4 w-24" />
        </div>
      </div>
    </div>
  );
}

export function JourneyBookingSkeleton({
  count = 3,
  className,
  ...props
}: JourneyBookingSkeletonProps) {
  const safeCount =
    Number.isFinite(count)
      ? Math.min(10, Math.max(1, Math.floor(count)))
      : 3;

  return (
    <div
      {...props}
      className={[
        'flex flex-col gap-3',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-label="Loading bookings"
    >
      {Array.from({ length: safeCount }, (_, index) => (
        <BookingSkeletonCard key={index} />
      ))}

      <span className="sr-only">Loading bookings...</span>
    </div>
  );
}

export default JourneyBookingSkeleton;
