
'use client';

import { useEffect } from 'react';

// =============================================================================
// Types
// =============================================================================

export interface AccountingReportsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

export default function AccountingReportsError({
  error,
  reset,
}: AccountingReportsErrorProps) {
  useEffect(() => {
    // Replace with your application error-monitoring integration if available.
    console.error('Accounting Reports Route Error:', error);
  }, [error]);

  return (
    <main
      role="alert"
      className="flex min-h-[50vh] items-center justify-center p-6"
    >
      <section className="w-full max-w-lg space-y-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[var(--danger)]/10">
          <span
            aria-hidden="true"
            className="text-xl font-semibold text-[var(--danger)]"
          >
            !
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Unable to load Accounting Reports
          </h2>

          <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
            An unexpected error occurred while loading the accounting
            reports page. Please try again.
          </p>

          {error.digest && (
            <p className="text-xs text-[var(--foreground-muted)]">
              Error reference: {error.digest}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={reset}
          className={[
            'inline-flex items-center justify-center',
            'rounded-[var(--radius-md)]',
            'bg-[var(--brand)] px-5 py-2.5',
            'text-sm font-medium',
            'text-[var(--brand-foreground)]',
            'transition-colors hover:bg-[var(--brand-hover)]',
            'focus-visible:outline-none',
            'focus-visible:ring-2',
            'focus-visible:ring-[var(--brand)]',
            'focus-visible:ring-offset-2',
          ].join(' ')}
        >
          Try again
        </button>
      </section>
    </main>
  );
}
