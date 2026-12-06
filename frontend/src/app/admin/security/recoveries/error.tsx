
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Recovery Page Error Boundary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Catch unexpected errors within the recovery route.
// - Display a consistent error state.
// - Allow the administrator to retry rendering the route.
//
// -----------------------------------------------------------------------------

import {
  useEffect,
} from 'react';

import {
  ErrorState,
} from '@/components/ui';

import {
  RecoveryPageContainer,
} from '@/components/admin/security/recoveries/layout';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface AdminRecoveriesErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// =============================================================================
// Error Boundary
// =============================================================================

export default function AdminRecoveriesError({
  error,
  reset,
}: AdminRecoveriesErrorProps) {
  useEffect(() => {
    // Replace with your centralized error reporting service if available.
    console.error(
      'Recovery management route error:',
      error,
    );
  }, [error]);

  return (
    <RecoveryPageContainer className="py-6">
      <ErrorState
        title="Unable to load recovery management"
        description="An unexpected error occurred while loading the recovery control center. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </RecoveryPageContainer>
  );
}
