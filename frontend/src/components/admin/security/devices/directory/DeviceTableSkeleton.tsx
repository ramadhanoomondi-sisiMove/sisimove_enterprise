import { Card } from '@/components/ui';

export interface DeviceTableSkeletonProps {
  readonly rows?: number;
}

export function DeviceTableSkeleton({
  rows = 6,
}: DeviceTableSkeletonProps) {
  return (
    <Card
      padding="none"
      className="overflow-hidden"
    >
      <div
        aria-label="Loading devices"
        aria-busy="true"
      >
        <div className="border-b border-[var(--border)] px-4 py-4">
          <div className="h-4 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
        </div>

        <div className="divide-y divide-[var(--border)]">
          {Array.from({ length: rows }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 px-4 py-5"
            >
              <div className="h-10 w-10 shrink-0 animate-pulse rounded-[var(--radius-md)] bg-[var(--background-muted)]" />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-3 w-40 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
                <div className="h-3 w-28 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
              </div>

              <div className="hidden h-6 w-20 animate-pulse rounded-full bg-[var(--background-muted)] sm:block" />
              <div className="hidden h-6 w-20 animate-pulse rounded-full bg-[var(--background-muted)] lg:block" />
              <div className="hidden h-3 w-28 animate-pulse rounded bg-[var(--background-muted)] md:block" />
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}