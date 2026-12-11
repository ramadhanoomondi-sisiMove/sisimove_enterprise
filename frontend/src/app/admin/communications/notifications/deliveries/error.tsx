
'use client';

/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Deliveries Error
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Catch errors thrown within the deliveries route segment.
 * - Display a useful error message.
 * - Allow the user to retry rendering the route.
 *
 * -------------------------------------------------------------------------- */

import {
  Button,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveriesErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function NotificationDeliveriesError({
  error,
  reset,
}: NotificationDeliveriesErrorProps) {
  return (
    <div
      role="alert"
      className="flex min-h-[320px] items-center justify-center px-4 py-10"
    >
      <div className="w-full max-w-md space-y-4 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--danger)]/10">
          <span className="text-xl font-semibold text-[var(--danger)]">
            !
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Unable to load notification deliveries
          </h2>

          <p className="text-sm text-[var(--foreground-secondary)]">
            Something went wrong while displaying the notification delivery
            directory. Please try again.
          </p>

          {process.env.NODE_ENV === 'development' && (
            <p className="break-words text-xs text-[var(--danger)]">
              {error.message}
            </p>
          )}

          {error.digest && (
            <p className="text-xs text-[var(--foreground-secondary)]">
              Error reference: {error.digest}
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <Button
            type="button"
            variant="primary"
            onClick={reset}
          >
            Try again
          </Button>
        </div>
      </div>
    </div>
  );
}
