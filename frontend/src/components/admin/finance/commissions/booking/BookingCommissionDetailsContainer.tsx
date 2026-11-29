
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Booking Commission Details Container
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the page-level layout for booking commission details.
// - Provide navigation back to the previous page.
// - Pass the commission public ID to the details layout.
// - Delegate data fetching, lifecycle operations and detail composition.
//
// Architecture:
// - Page container owns page width and spacing.
// - Back navigation handles return navigation.
// - Details layout owns query and operation orchestration.
// - No duplicate data fetching or business logic.
// -----------------------------------------------------------------------------

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui';
import { CommissionPageContainer } from '../layout/CommissionPageContainer';
import { BookingCommissionDetailsLayout } from './BookingCommissionDetailsLayout';

export interface BookingCommissionDetailsContainerProps {
  readonly commissionPublicId: string;
}

export function BookingCommissionDetailsContainer({
  commissionPublicId,
}: BookingCommissionDetailsContainerProps) {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push('/admin/finance/commissions');
  };

  return (
    <CommissionPageContainer>
      <div className="mb-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
        >
          ← Back
        </Button>
      </div>

      <BookingCommissionDetailsLayout
        commissionPublicId={commissionPublicId}
      />
    </CommissionPageContainer>
  );
}

export default BookingCommissionDetailsContainer;
