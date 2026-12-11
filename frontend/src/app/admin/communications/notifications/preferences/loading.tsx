
export default function AdminNotificationPreferencesLoading() {
  return (
    <div
      className="flex min-w-0 flex-col gap-6 animate-pulse"
      aria-label="Loading notification preferences"
      aria-busy="true"
    >
      {/* Directory header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-6 w-52 rounded bg-[var(--muted)]" />
          <div className="h-4 w-64 rounded bg-[var(--muted)]" />
        </div>

        <div className="h-9 w-28 rounded-lg bg-[var(--muted)]" />
      </div>

      {/* Search */}
      <div className="h-10 w-full rounded-lg bg-[var(--muted)]" />

      {/* Status filters */}
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="h-9 w-28 rounded-lg bg-[var(--muted)]"
          />
        ))}
      </div>

      {/* Preference table */}
      <div className="overflow-hidden rounded-xl border border-[var(--border)]">
        <div className="flex gap-4 border-b border-[var(--border)] p-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-4 flex-1 rounded bg-[var(--muted)]"
            />
          ))}
        </div>

        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b border-[var(--border)] p-4 last:border-b-0"
          >
            <div className="h-4 w-28 rounded bg-[var(--muted)]" />
            <div className="h-4 flex-1 rounded bg-[var(--muted)]" />
            <div className="h-6 w-20 rounded-full bg-[var(--muted)]" />
            <div className="h-8 w-16 rounded bg-[var(--muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
