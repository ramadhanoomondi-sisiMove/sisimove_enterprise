
'use client';

/**
 * -----------------------------------------------------------------------------
 * sisiMove — Provider Journey Error Boundary
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Catch errors thrown within the Journey route segment.
 * - Present a clear recovery message.
 * - Allow the user to retry rendering the route.
 *
 * Architecture:
 * - Route-level Next.js error boundary.
 * - Does not perform API requests.
 * - Does not expose internal error details to the user.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

interface ProviderJourneyErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

export default function ProviderJourneyError({
  error,
  reset,
}: ProviderJourneyErrorProps) {
  return (
    <main
      className="flex min-h-[50vh] w-full items-center justify-center px-4 py-12"
      role="alert"
    >
      <section className="w-full max-w-lg rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--danger)]">
          <AlertCircle size={24} aria-hidden="true" />
        </div>

        <h1 className="text-xl font-semibold text-[var(--foreground)]">
          Unable to load Journey
        </h1>

        <p className="mt-3 text-sm leading-6 text-[var(--foreground-secondary)]">
          Something went wrong while displaying this Journey.
          Please try again.
        </p>

        {error.digest && (
          <p className="mt-3 text-xs text-[var(--foreground-muted)]">
            Reference: {error.digest}
          </p>
        )}

        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
