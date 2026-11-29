
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Read the settlement public ID from the route.
// - Fetch the settlement through useAdminSettlement.
// - Handle loading, error and missing-record states.
// - Render the settlement details layout.
//
// Architecture:
// - TanStack Query manages settlement fetching and caching.
// - Feature hooks own API communication.
// - The details layout owns presentation only.
// - Backend endpoints remain authoritative for settlement operations.
// -----------------------------------------------------------------------------

import { useParams } from 'next/navigation';

import {
  useAdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementPageContainer,
} from '@/components/admin/finance/settlements/layout';

import {
  SettlementDetailsLayout,
} from '@/components/admin/finance/settlements/details';

import {
  SettlementErrorState,
  SettlementLoadingState,
} from '@/components/admin/finance/settlements/shared';

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function AdminSettlementDetailsPage() {
  const params = useParams<{ publicId: string }>();

  const publicId = params.publicId;

  const {
    settlement,
    isLoading,
    isError,
  } = useAdminSettlement(publicId);

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <SettlementPageContainer size="2xl" className="py-6">
        <SettlementLoadingState rows={5} />
      </SettlementPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <SettlementPageContainer size="2xl" className="py-6">
        <SettlementErrorState
          title="Unable to load settlement"
          description="The requested financial settlement could not be retrieved. Please try again."
        />
      </SettlementPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Not Found
  // ---------------------------------------------------------------------------

  if (!settlement) {
    return (
      <SettlementPageContainer size="2xl" className="py-6">
        <SettlementErrorState
          title="Settlement not found"
          description="No financial settlement was found for the supplied public ID."
        />
      </SettlementPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Settlement Details
  // ---------------------------------------------------------------------------

  return (
    <SettlementPageContainer size="2xl" className="py-6">
      <SettlementDetailsLayout settlement={settlement} />
    </SettlementPageContainer>
  );
}
