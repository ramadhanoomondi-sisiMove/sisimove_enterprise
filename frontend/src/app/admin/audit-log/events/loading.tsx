
import { Skeleton } from '@/components/ui';

export default function AdminAuditEventsLoading() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>

      {/* Search and filters */}
      <section
        aria-label="Loading audit event filters"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        </div>
      </section>

      {/* Events table */}
      <section
        aria-label="Loading audit events"
        className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-56" />
          </div>

          <Skeleton className="h-9 w-28" />
        </div>

        <div className="space-y-0 p-5">
          {Array.from({ length: 7 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b border-[var(--border-subtle)] py-4 last:border-0"
            >
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-48 max-w-full" />
                <Skeleton className="h-3 w-32 max-w-full" />
              </div>

              <Skeleton className="hidden h-6 w-24 sm:block" />
              <Skeleton className="hidden h-6 w-28 md:block" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[var(--border)] p-5">
          <Skeleton className="h-4 w-36" />
          <div className="flex gap-2">
            <Skeleton className="h-9 w-9" />
            <Skeleton className="h-9 w-9" />
            <Skeleton className="h-9 w-9" />
          </div>
        </div>
      </section>
    </div>
  );
}
