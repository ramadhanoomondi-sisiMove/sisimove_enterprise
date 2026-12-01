
export default function AccountingReportsLoading() {
  return (
    <main
      aria-label="Loading accounting reports"
      aria-busy="true"
      className="space-y-6"
    >
      {/* Page Header */}

      <div className="space-y-2">
        <div className="h-7 w-56 animate-pulse rounded-md bg-[var(--background-muted)]" />

        <div className="h-4 w-full max-w-xl animate-pulse rounded-md bg-[var(--background-muted)]" />
      </div>

      {/* Report Directory Cards */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            key={index}
            className={[
              'flex min-h-52 flex-col gap-5',
              'rounded-[var(--radius-lg)]',
              'border border-[var(--border)]',
              'bg-[var(--surface)] p-5',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-3 w-28 animate-pulse rounded bg-[var(--background-muted)]" />

              <div className="h-5 w-5 animate-pulse rounded bg-[var(--background-muted)]" />
            </div>

            <div className="space-y-3">
              <div className="h-5 w-36 animate-pulse rounded bg-[var(--background-muted)]" />

              <div className="space-y-2">
                <div className="h-3 w-full animate-pulse rounded bg-[var(--background-muted)]" />

                <div className="h-3 w-5/6 animate-pulse rounded bg-[var(--background-muted)]" />

                <div className="h-3 w-2/3 animate-pulse rounded bg-[var(--background-muted)]" />
              </div>
            </div>

            <div className="mt-auto h-4 w-24 animate-pulse rounded bg-[var(--background-muted)]" />
          </div>
        ))}
      </div>
    </main>
  );
}
