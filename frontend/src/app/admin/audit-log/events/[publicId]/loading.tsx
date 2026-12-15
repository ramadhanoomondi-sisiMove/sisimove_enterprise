
import { Skeleton } from '@/components/ui';

export default function AdminAuditEventDetailsLoading() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb and page heading */}
      <div className="space-y-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      {/* Event header */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <Skeleton className="h-6 w-64 max-w-full" />
            <Skeleton className="h-4 w-48 max-w-full" />

            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-36" />
            </div>
          </div>

          <Skeleton className="h-9 w-28" />
        </div>
      </section>

      {/* Event details */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-5 space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-5 w-full max-w-sm" />
            </div>
          ))}
        </div>
      </section>

      {/* Security information */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <Skeleton className="mb-3 h-5 w-36" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <Skeleton className="mt-2 h-4 w-3/4" />
      </section>
    </div>
  );
}
