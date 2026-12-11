
// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Details Loading
// -----------------------------------------------------------------------------

export default function NotificationPreferenceDetailsLoading() {
  return (
    <div
      className="space-y-6"
      role="status"
      aria-live="polite"
      aria-label="Loading notification preference details"
    >
      {/* Page heading skeleton */}
      <div className="space-y-2">
        <div className="h-6 w-64 animate-pulse rounded-md bg-[var(--background-muted)]" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-[var(--background-muted)]" />
      </div>

      {/* Identity and member panels */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-xl border border-[var(--border)] p-5"
          >
            <div className="h-4 w-36 animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-5 w-52 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-4 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
          </div>
        ))}
      </div>

      {/* Preference summary panels */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-xl border border-[var(--border)] p-5"
          >
            <div className="h-4 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-8 w-24 animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-3 w-full animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-3 w-3/4 animate-pulse rounded bg-[var(--background-muted)]" />
          </div>
        ))}
      </div>

      {/* Category preferences */}
      <div className="space-y-4 rounded-xl border border-[var(--border)] p-5">
        <div className="h-5 w-56 animate-pulse rounded bg-[var(--background-muted)]" />

        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0"
          >
            <div className="space-y-2">
              <div className="h-4 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-3 w-56 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
            </div>

            <div className="h-5 w-10 animate-pulse rounded-full bg-[var(--background-muted)]" />
          </div>
        ))}
      </div>

      {/* Audit information */}
      <div className="space-y-4 rounded-xl border border-[var(--border)] p-5">
        <div className="h-4 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
        <div className="h-4 w-64 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
        <div className="h-4 w-64 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
      </div>

      <span className="sr-only">
        Loading notification preference details...
      </span>
    </div>
  );
}
