'use client';

/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursements Route Error
 * -----------------------------------------------------------------------------
 *
 * Handles errors thrown while rendering the financial disbursements route.
 *
 * Architecture:
 * - Next.js App Router owns route-level error boundaries.
 * - The error boundary provides the recovery action.
 * - Error presentation is delegated to the disbursement feature.
 * - Reset requests a retry through the Next.js error boundary.
 * -----------------------------------------------------------------------------
 */

import { useEffect } from 'react';

import { DisbursementErrorState } from '@/components/admin/finance/disbursements/shared';

// =============================================================================
// Props
// =============================================================================

interface DisbursementsErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

// =============================================================================
// Route Error
// =============================================================================

export default function DisbursementsError({
  error,
  reset,
}: DisbursementsErrorProps) {
  useEffect(() => {
    // Replace with the application's error reporting integration if available.
    console.error('Financial disbursements route error:', error);
  }, [error]);

  return (
    <div className="space-y-6">
      <DisbursementErrorState
        description="An unexpected error occurred while displaying financial disbursements. Please try again."
        onRetry={reset}
      />
    </div>
  );
}