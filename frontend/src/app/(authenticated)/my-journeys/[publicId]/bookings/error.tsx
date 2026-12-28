
'use client';

import { useEffect } from 'react';

export interface JourneyBookingsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

export default function JourneyBookingsError({
  error,
  reset,
}: JourneyBookingsErrorProps) {
  useEffect(() => {
    // Keep the error available to the application's error reporting
    // infrastructure when one is configured.
    console.error('Journey bookings route error:', error);
  }, [error]);

  return (
    <section
      className="w-full rounded-[var(--radius-lg)] border border-[var(--border)] p-6 sm:p-8"
      role="alert"
      aria-labelledby="journey-bookings-error-title"
    >
      <div className="mx-auto max-w-xl space-y-4 text-center">
        <div
          className="mx-auto flex size-12 items-center justify-center rounded-full bg-[var(--danger-soft)] text-[var(--danger)]"
          aria-hidden="true"
        >
          <span className="text-xl font-semibold">!</span>
        </div>

        <div className="space-y-2">
          <h1
            id="journey-bookings-error-title"
            className="text-lg font-semibold text-[var(--foreground)]"
          >
            Unable to load Journey bookings
          </h1>

          <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
            Something went wrong while displaying the bookings
            for this Journey. Please try again.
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
          className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
