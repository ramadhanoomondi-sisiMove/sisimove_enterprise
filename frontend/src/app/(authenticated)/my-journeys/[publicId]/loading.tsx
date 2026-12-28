
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Provider Journey Loading State
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Provide immediate visual feedback while the Journey page loads.
 * - Preserve the page's general content structure.
 * - Avoid starting duplicate data requests.
 *
 * -----------------------------------------------------------------------------
 */

export default function ProviderJourneyLoading() {
  return (
    <div
      className="w-full space-y-6"
      role="status"
      aria-label="Loading Journey management"
      aria-busy="true"
    >
      {/* Breadcrumb skeleton */}
      <div className="h-4 w-40 animate-pulse rounded bg-[var(--background-muted)]" />

      {/* Management heading */}
      <section className="space-y-3">
        <div className="h-3 w-32 animate-pulse rounded bg-[var(--background-muted)]" />
        <div className="h-8 w-64 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-[var(--background-muted)]" />
      </section>

      {/* Journey heading */}
      <section className="space-y-3">
        <div className="h-3 w-36 animate-pulse rounded bg-[var(--background-muted)]" />
        <div className="h-6 w-52 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
        <div className="h-4 w-full max-w-md animate-pulse rounded bg-[var(--background-muted)]" />
      </section>

      {/* Navigation skeleton */}
      <div className="hidden gap-3 border-b border-[var(--border-subtle)] pb-3 md:flex">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-9 w-24 animate-pulse rounded-lg bg-[var(--background-muted)]"
          />
        ))}
      </div>

      {/* Overview content skeleton */}
      <section className="space-y-5">
        <div className="h-40 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)]" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)]"
            />
          ))}
        </div>

        <div className="h-64 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)]" />
      </section>

      <span className="sr-only">Loading Journey information...</span>
    </div>
  );
}
