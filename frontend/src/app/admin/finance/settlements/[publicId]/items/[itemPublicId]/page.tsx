
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Read the parent settlement public ID from the route.
// - Read the settlement item public ID from the route.
// - Fetch settlement items through useAdminSettlementItems.
// - Resolve the requested item.
// - Handle loading, error and missing-item states.
// - Render the settlement item details layout.
//
// Architecture:
// - TanStack Query manages server data and caching.
// - Feature hooks own API communication.
// - Item lookup uses the public ID returned by the backend.
// - The details layout remains presentation-focused.
// - Backend endpoints remain authoritative for item operations.
// -----------------------------------------------------------------------------

import { useParams } from 'next/navigation';

import {
  useAdminSettlementItems,
} from '@/features/admin/finance/settlements';

import {
  SettlementPageContainer,
} from '@/components/admin/finance/settlements/layout';

import {
  SettlementItemDetailsLayout,
} from '@/components/admin/finance/settlements/items';

import {
  SettlementEmptyState,
  SettlementErrorState,
  SettlementLoadingState,
} from '@/components/admin/finance/settlements/shared';

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function AdminSettlementItemDetailsPage() {
  const params = useParams<{
    publicId: string;
    itemPublicId: string;
  }>();

  const settlementPublicId = params.publicId;
  const itemPublicId = params.itemPublicId;

  const {
    items,
    isLoading,
    isError,
  } = useAdminSettlementItems(settlementPublicId);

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
          title="Unable to load settlement items"
          description="The items belonging to this financial settlement could not be retrieved. Please try again."
        />
      </SettlementPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Resolve Item
  // ---------------------------------------------------------------------------

  const item = items.find(
    (candidate) => candidate.publicId === itemPublicId,
  );

  // ---------------------------------------------------------------------------
  // Not Found
  // ---------------------------------------------------------------------------

  if (!item) {
    return (
      <SettlementPageContainer size="2xl" className="py-6">
        <SettlementEmptyState
          title="Settlement item not found"
          description="The requested item could not be found within this financial settlement."
        />
      </SettlementPageContainer>
    );
  }

  // ---------------------------------------------------------------------------
  // Item Details
  // ---------------------------------------------------------------------------

  return (
    <SettlementPageContainer size="2xl" className="py-6">
      <SettlementItemDetailsLayout item={item} />
    </SettlementPageContainer>
  );
}
