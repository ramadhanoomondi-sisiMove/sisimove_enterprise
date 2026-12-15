
// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Loading State
// -----------------------------------------------------------------------------
//
// Provides a loading interface for the Audit Log overview route.
//
// Responsibilities:
// - Preserve the expected page layout while content loads.
// - Display skeleton placeholders for overview statistics.
// - Display skeleton placeholders for recent audit events.
// - Minimize layout shifts during data loading.
// - Use shared sisiMove design-system primitives.
//
// This component does NOT:
// - Fetch audit data.
// - Manage application state.
// - Perform API requests.
// - Replace feature-level loading states.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import {
  Skeleton,
} from '@/components/ui';

// =============================================================================
// Loading Component
// =============================================================================

export default function AdminAuditLogLoading() {
  return (
    <div
      className="w-full space-y-6"
      aria-label="Loading Audit Log"
      aria-busy="true"
    >
      {/* ------------------------------------------------------------------- */}
      {/* Overview Header                                                     */}
      {/* ------------------------------------------------------------------- */}

      <section className="space-y-3">
        <div className="flex items-start gap-3">
          <Skeleton
            className="h-11 w-11 shrink-0"
            radius="lg"
          />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-3 w-32" />

            <Skeleton className="h-7 w-52 max-w-full" />

            <Skeleton className="h-4 w-full max-w-2xl" />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Summary Statistics                                                  */}
      {/* ------------------------------------------------------------------- */}

      <section
        aria-label="Loading audit statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className={[
              'rounded-[var(--radius-lg)]',
              'border border-[var(--border)]',
              'bg-[var(--surface)]',
              'p-5',
              'space-y-4',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-4 w-28" />

              <Skeleton
                className="h-9 w-9"
                radius="lg"
              />
            </div>

            <Skeleton className="h-8 w-24" />

            <Skeleton className="h-3 w-36" />
          </div>
        ))}
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Recent Audit Events                                                 */}
      {/* ------------------------------------------------------------------- */}

      <section
        aria-label="Loading recent audit events"
        className={[
          'overflow-hidden',
          'rounded-[var(--radius-lg)]',
          'border border-[var(--border)]',
          'bg-[var(--surface)]',
        ].join(' ')}
      >
        {/* Section Header */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] p-5">
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />

            <Skeleton className="h-3 w-64 max-w-full" />
          </div>

          <Skeleton className="h-9 w-28" />
        </div>

        {/* Table Header */}

        <div className="hidden grid-cols-5 gap-4 border-b border-[var(--border-subtle)] bg-[var(--background-subtle)] px-5 py-3 md:grid">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton
              key={index}
              className="h-3 w-20"
            />
          ))}
        </div>

        {/* Table Rows */}

        <div className="divide-y divide-[var(--border-subtle)]">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-5 md:items-center md:gap-4"
            >
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24 md:hidden" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-5 w-24" />
              </div>

              <Skeleton className="hidden h-4 w-28 md:block" />

              <Skeleton className="hidden h-4 w-32 md:block" />

              <Skeleton className="hidden h-4 w-24 md:block" />
            </div>
          ))}
        </div>

        {/* Table Footer */}

        <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] px-5 py-4">
          <Skeleton className="h-4 w-32" />

          <div className="flex gap-2">
            <Skeleton className="h-9 w-9" radius="md" />
            <Skeleton className="h-9 w-9" radius="md" />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Security Notice                                                     */}
      {/* ------------------------------------------------------------------- */}

      <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background-subtle)] p-5">
        <div className="flex items-start gap-3">
          <Skeleton
            className="h-9 w-9 shrink-0"
            radius="lg"
          />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-full max-w-2xl" />
            <Skeleton className="h-3 w-3/4 max-w-xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
