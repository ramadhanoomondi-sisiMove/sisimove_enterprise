
export default function BoardingLoading() {
  return (
    <main className="page-container py-6 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-[var(--muted)]" />

        <div className="h-40 animate-pulse rounded-xl bg-[var(--muted)]" />

        <div className="h-56 animate-pulse rounded-xl bg-[var(--muted)]" />

        <div className="h-64 animate-pulse rounded-xl bg-[var(--muted)]" />
      </div>
    </main>
  );
}
