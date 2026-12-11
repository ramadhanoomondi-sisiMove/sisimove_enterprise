
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Details Error
// -----------------------------------------------------------------------------

import { useEffect } from 'react';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

export default function NotificationPreferenceDetailsError({
  error,
  reset,
}: NotificationPreferenceDetailsErrorProps) {
  useEffect(() => {
    // Replace with the application's error reporting service if configured.
    console.error(
      'Notification preference details route error:',
      error,
    );
  }, [error]);

  return (
    <section
      className="
        flex min-h-[320px] items-center justify-center
        rounded-[var(--radius-md)]
        border border-[var(--border)]
        p-6
      "
      role="alert"
    >
      <div className="w-full max-w-md space-y-5 text-center">
        {/* Error icon */}
        <div
          className="
            mx-auto flex h-12 w-12 items-center justify-center
            rounded-full
            bg-[var(--danger)]/10
            text-[var(--danger)]
          "
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
        </div>

        {/* Error message */}
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-foreground">
            Something went wrong
          </h2>

          <p className="text-sm text-muted-foreground">
            We were unable to display the notification preference
            details. Please try again.
          </p>

          {error.digest && (
            <p className="text-xs text-muted-foreground">
              Error reference: {error.digest}
            </p>
          )}
        </div>

        {/* Retry */}
        <button
          type="button"
          onClick={reset}
          className="
            inline-flex items-center justify-center
            rounded-[var(--radius-md)]
            bg-[var(--brand)]
            px-4 py-2
            text-sm font-medium text-white
            transition-opacity
            hover:opacity-90
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[var(--primary)]
            focus-visible:ring-offset-2
          "
        >
          Try again
        </button>
      </div>
    </section>
  );
}
