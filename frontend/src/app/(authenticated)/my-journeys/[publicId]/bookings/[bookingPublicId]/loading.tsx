
export default function JourneyBookingDetailsLoading() {
  return (
    <section
      className="w-full space-y-5"
      aria-label="Loading booking details"
      aria-busy="true"
    >
      <div className="space-y-2">
        <div className="h-7 w-56 animate-pulse rounded-md bg-[var(--background-muted)]" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-md bg-[var(--background-muted)]" />
      </div>

      {Array.from({ length: 7 }, (_, index) => (
        <div
          key={index}
          className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="h-5 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
            <div className="h-6 w-20 animate-pulse rounded-full bg-[var(--background-muted)]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="h-3 w-20 animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-4 w-36 animate-pulse rounded bg-[var(--background-muted)]" />
            </div>

            <div className="space-y-2">
              <div className="h-3 w-20 animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-4 w-36 animate-pulse rounded bg-[var(--background-muted)]" />
            </div>
          </div>
        </div>
      ))}

      <span className="sr-only">
        Loading booking details. Please wait.
      </span>
    </section>
  );
}
