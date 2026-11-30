// src/app/admin/finance/disbursements/[publicId]/error.tsx
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Details Error Boundary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Handle errors occurring within the disbursement details route segment.
// - Display a consistent error state.
// - Allow the user to retry rendering the route.
//
// Architecture:
// - Next.js route-level error boundary.
// - Receives the error and reset callback from Next.js.
// - Does not perform API requests or manage disbursement operations.
// - The reset callback retries rendering the route segment.
// -----------------------------------------------------------------------------

import { useEffect } from 'react';

import { DisbursementErrorState } from '@/components/admin/finance/disbursements/shared';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface DisbursementDetailsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function DisbursementDetailsError({
  error,
  reset,
}: DisbursementDetailsErrorProps) {
  useEffect(() => {
    // Keep route errors available for development diagnostics.
    console.error('Disbursement details route error:', error);
  }, [error]);

  return (
    <div className="space-y-6">
      <DisbursementErrorState
        onRetry={reset}
        isRetrying={false}
        description="We could not load the disbursement details. Please try again."
      />
    </div>
  );
}