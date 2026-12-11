
export default function AdminNotificationDirectoryLoading() {
  return (
    <div
      className="flex min-w-0 flex-col gap-6 animate-pulse"
      aria-label="Loading notification directory"
      aria-busy="true"
    >
      {/* Directory header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-6 w-48 rounded bg-[var(--muted)]" />
          <div className="h-4 w-64 rounded bg-[var(--muted)]" />
        </div>

        <div className="h-9 w-28 rounded-lg bg-[var(--muted)]" />
      </div>

      {/* Search */}
      <div className="h-10 w-full rounded-lg bg-[var(--muted)]" />

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="h-9 w-32 rounded-lg bg-[var(--muted)]"
          />
        ))}
      </div>

      {/* Notification table */}
      <div className="overflow-hidden rounded-xl border border-[var(--border)]">
        <div className="flex gap-4 border-b border-[var(--border)] p-4">
          {Array.from({ length: 5 }, (_, index) => (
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
            <div className="h-4 w-24 rounded bg-[var(--muted)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
