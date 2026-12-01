'use client';

interface AdminAccountingJournalsErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

export default function AdminAccountingJournalsError({
  error,
  reset,
}: AdminAccountingJournalsErrorProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-4 py-16 text-center">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">
          Unable to load accounting journals
        </h2>

        <p className="text-sm text-muted-foreground">
          An unexpected error occurred while loading the journal directory.
          Please try again.
        </p>

        {error.digest ? (
          <p className="text-xs text-muted-foreground">
            Reference: {error.digest}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        onClick={reset}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Try again
      </button>
    </main>
  );
}