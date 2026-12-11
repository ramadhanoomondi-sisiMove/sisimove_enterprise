'use client';

// -----------------------------------------------------------------------------
// sisiMove — Notification Details Error Boundary
// -----------------------------------------------------------------------------

import { useEffect } from 'react';

import { ErrorState } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

interface NotificationDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function NotificationDetailsError({
  error,
  reset,
}: NotificationDetailsErrorProps) {
  useEffect(() => {
    // Replace with your application error-reporting service when configured.
    console.error(
      'Notification details route error:',
      error,
    );
  }, [error]);

  return (
    <div className="flex min-h-[320px] items-center justify-center">
      <ErrorState
        title="Unable to display notification"
        description="Something went wrong while displaying this notification. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
        className="w-full"
      />
    </div>
  );
}