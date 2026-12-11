
export default function AdminNotificationsLoading() {
  return (
    <div
      className="flex min-w-0 flex-col gap-6 animate-pulse"
      aria-label="Loading notifications"
      aria-busy="true"
    >
      {/* Overview metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="rounded-xl border border-[var(--border)] p-5"
          >
            <div className="h-4 w-32 rounded bg-[var(--muted)]" />
            <div className="mt-4 h-8 w-20 rounded bg-[var(--muted)]" />
            <div className="mt-3 h-3 w-40 rounded bg-[var(--muted)]" />
          </div>
        ))}
      </div>

      {/* Status summaries */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div
            key={index}
            className="rounded-xl border border-[var(--border)] p-5"
          >
            <div className="h-5 w-40 rounded bg-[var(--muted)]" />
            <div className="mt-6 h-3 w-full rounded bg-[var(--muted)]" />
            <div className="mt-4 h-3 w-3/4 rounded bg-[var(--muted)]" />
            <div className="mt-4 h-3 w-1/2 rounded bg-[var(--muted)]" />
          </div>
        ))}
      </div>

      {/* Channel and alert summaries */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div
            key={index}
            className="min-h-48 rounded-xl border border-[var(--border)] p-5"
          >
            <div className="h-5 w-44 rounded bg-[var(--muted)]" />
            <div className="mt-6 space-y-4">
              <div className="h-3 w-full rounded bg-[var(--muted)]" />
              <div className="h-3 w-5/6 rounded bg-[var(--muted)]" />
              <div className="h-3 w-2/3 rounded bg-[var(--muted)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
