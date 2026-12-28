
'use client';

import { useEffect } from 'react';

interface BoardingErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function BoardingError({
  error,
  reset,
}: BoardingErrorProps) {
  useEffect(() => {
    console.error('Journey boarding route error:', error);
  }, [error]);

  return (
    <main className="page-container py-8">
      <div className="mx-auto max-w-2xl rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
        <h1 className="text-lg font-semibold">
          Something went wrong
        </h1>

        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          We could not display the journey boarding page.
          Please try again.
        </p>

        <button
          type="button"
          onClick={reset}
          className="mt-5 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
