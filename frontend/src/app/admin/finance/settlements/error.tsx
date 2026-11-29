
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Financial Settlements Error Route
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Catch errors thrown within the settlements route segment.
// - Present settlement-specific error feedback.
// - Allow the user to retry the failed route.
//
// Architecture:
// - Reuses the shared settlement error presentation.
// - Does not perform API calls or interpret backend error codes.
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

import {
  SettlementErrorState,
  SettlementPageContainer,
} from '@/components/admin/finance/settlements';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface FinancialSettlementsErrorProps {
  readonly error: Error & {
    readonly digest?: string;
  };

  readonly reset: () => void;
}

// -----------------------------------------------------------------------------
// Error Boundary
// -----------------------------------------------------------------------------

export default function FinancialSettlementsError({
  error,
  reset,
}: FinancialSettlementsErrorProps) {
  return (
    <SettlementPageContainer size="2xl">
      <div className="space-y-6">
        <SettlementErrorState
          title="Unable to load financial settlements"
          description={
            error.message ||
            'An unexpected error occurred while loading settlement data.'
          }
        />

        <div className="flex justify-center">
          <Button
            type="button"
            onClick={reset}
          >
            Try again
          </Button>
        </div>
      </div>
    </SettlementPageContainer>
  );
}
