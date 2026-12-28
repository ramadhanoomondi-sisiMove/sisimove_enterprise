
export default function JourneyBookingsLoading() {
  return (
    <section
      aria-label="Loading Journey bookings"
      aria-busy="true"
      className="w-full space-y-6"
    >
      <div className="space-y-2">
        <div className="h-7 w-48 animate-pulse rounded-md bg-[var(--background-muted)]" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-md bg-[var(--background-muted)]" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="h-11 w-full animate-pulse rounded-md bg-[var(--background-muted)] sm:max-w-sm" />
        <div className="h-11 w-full animate-pulse rounded-md bg-[var(--background-muted)] sm:max-w-48" />
      </div>

      <div className="space-y-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="h-5 w-36 animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-6 w-24 animate-pulse rounded-full bg-[var(--background-muted)]" />
            </div>

            <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-[var(--background-muted)]" />

            <div className="flex justify-between gap-4">
              <div className="h-4 w-24 animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-4 w-20 animate-pulse rounded bg-[var(--background-muted)]" />
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only">
        Loading bookings. Please wait.
      </span>
    </section>
  );
}
