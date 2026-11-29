
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Details Route Error
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Handle errors raised within the settlement detail route.
// - Display a recovery action.
// - Allow Next.js to retry rendering the route.
//
// Architecture:
// - Uses the Next.js route error boundary.
// - Does not perform API requests.
// - Does not implement settlement business logic.
// -----------------------------------------------------------------------------

import {
  SettlementPageContainer,
} from '@/components/admin/finance/settlements/layout';

import {
  SettlementErrorState,
} from '@/components/admin/finance/settlements/shared';

import {
  Button,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface AdminSettlementDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

// -----------------------------------------------------------------------------
// Error Boundary
// -----------------------------------------------------------------------------

export default function AdminSettlementDetailsError({
  reset,
}: AdminSettlementDetailsErrorProps) {
  return (
    <SettlementPageContainer size="2xl" className="py-6">
      <div className="space-y-4">
        <SettlementErrorState
          title="Settlement page error"
          description="Something went wrong while displaying this financial settlement. You can try loading the page again."
        />

        <div className="flex justify-center">
          <Button onClick={reset}>
            Try again
          </Button>
        </div>
      </div>
    </SettlementPageContainer>
  );
}
