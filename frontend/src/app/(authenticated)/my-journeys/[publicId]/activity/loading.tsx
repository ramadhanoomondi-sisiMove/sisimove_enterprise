
import JourneyActivitySkeleton from '@/features/journey/manage/components/activity/JourneyActivitySkeleton';

export default function JourneyActivityLoading() {
  return (
    <main
      className="page-container py-6 sm:py-8"
      aria-busy="true"
      aria-label="Loading journey activity"
    >
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="space-y-2">
          <div className="h-4 w-40 animate-pulse rounded bg-[var(--muted)]" />

          <div className="h-7 w-56 animate-pulse rounded bg-[var(--muted)]" />

          <div className="h-4 w-full max-w-xl animate-pulse rounded bg-[var(--muted)]" />
        </header>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
            >
              <div className="h-3 w-24 animate-pulse rounded bg-[var(--muted)]" />
              <div className="h-7 w-12 animate-pulse rounded bg-[var(--muted)]" />
            </div>
          ))}
        </div>

        <section className="space-y-4">
          <div className="space-y-2">
            <div className="h-5 w-40 animate-pulse rounded bg-[var(--muted)]" />
            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-[var(--muted)]" />
          </div>

          <JourneyActivitySkeleton items={5} />
        </section>
      </div>
    </main>
  );
}
