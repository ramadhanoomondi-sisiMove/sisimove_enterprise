'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Permission Control Center Error
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Handle unexpected Permission Control Center route errors.
// - Display a consistent error state.
// - Allow the administrator to retry rendering the route.
//
// -----------------------------------------------------------------------------

import {
  ErrorState,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminPermissionsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error
// =============================================================================

export default function AdminPermissionsError({
  error,
  reset,
}: AdminPermissionsErrorProps) {
  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <ErrorState
        title="Unable to display permission management"
        description={
          error.message ||
          'An unexpected error occurred while displaying the Permission Control Center.'
        }
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />

      {error.digest ? (
        <p className="mt-3 text-center text-xs text-[var(--foreground-muted)]">
          Error reference: {error.digest}
        </p>
      ) : null}
    </div>
  );
}