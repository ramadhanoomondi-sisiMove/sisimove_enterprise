
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Route Error
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Handle errors thrown within the Accounting route segment.
// - Display the shared Accounting error presentation.
// - Allow users to retry the failed route segment.
//
// Non-responsibilities:
// - Perform API error classification.
// - Expose internal error details.
// - Replace backend or feature-level error handling.
// -----------------------------------------------------------------------------

import { Button } from '@/components/ui';

import {
  AccountingErrorState,
} from '@/components/admin/finance/accounting/shared';

interface AccountingRouteErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };
  readonly reset: () => void;
}

export default function AccountingError({
  reset,
}: AccountingRouteErrorProps) {
  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
      <AccountingErrorState
        title="Unable to load Accounting"
        description="An unexpected error occurred while loading the Accounting control center. Please try again."
      />

      <div className="mt-4 flex justify-center">
        <Button
          variant="primary"
          size="md"
          onClick={reset}
        >
          Try again
        </Button>
      </div>
    </main>
  );
}
