
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Delivery Details Error Boundary
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Catch errors thrown by the delivery details route.
// - Display a clear error message.
// - Allow the user to retry rendering the route.
// - Show the error digest when available.
//
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

interface NotificationDeliveryDetailsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

// =============================================================================
// Component
// =============================================================================

export default function NotificationDeliveryDetailsError({
  error,
  reset,
}: NotificationDeliveryDetailsErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-[var(--danger)]/30 bg-[var(--surface)] px-5 py-8"
    >
      <div className="mx-auto max-w-lg text-center">
        <h2 className="text-base font-semibold text-[var(--danger)]">
          Unable to display delivery details
        </h2>

        <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
          Something went wrong while displaying this notification delivery.
          Please try again.
        </p>

        {process.env.NODE_ENV === 'development' && error.message && (
          <pre className="mt-4 overflow-x-auto rounded-lg bg-[var(--background-muted)] p-3 text-left text-xs text-[var(--foreground-secondary)]">
            {error.message}
          </pre>
        )}

        {error.digest && (
          <p className="mt-3 text-xs text-[var(--foreground-secondary)]">
            Error reference: {error.digest}
          </p>
        )}

        <div className="mt-5 flex justify-center">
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
