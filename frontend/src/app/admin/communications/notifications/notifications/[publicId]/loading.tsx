// -----------------------------------------------------------------------------
// sisiMove — Notification Details Loading
// -----------------------------------------------------------------------------

import { Skeleton } from '@/components/ui';

// =============================================================================
// Loading
// =============================================================================

export default function NotificationDetailsLoading() {
  return (
    <div
      className="space-y-6"
      role="status"
      aria-label="Loading notification details"
      aria-busy="true"
    >
      {/* Identity */}
      <section className="space-y-3">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-48" />
      </section>

      {/* Information */}
      <section className="rounded-[var(--radius-lg)] border border-[var(--border)] p-5">
        <Skeleton className="mb-4 h-5 w-32" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </section>

      {/* Details panels */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {Array.from({ length: 6 }, (_, index) => (
          <section
            key={index}
            className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] p-5"
          >
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </section>
        ))}
      </div>

      <span className="sr-only">
        Loading notification details...
      </span>
    </div>
  );
}