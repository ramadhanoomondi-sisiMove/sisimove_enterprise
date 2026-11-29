
// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Details Loading State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display a loading UI while the settlement item route loads.
// - Reuse the shared settlement loading component.
//
// Architecture:
// - No data fetching.
// - No local state.
// - No business logic.
// -----------------------------------------------------------------------------

import {
  SettlementPageContainer,
} from '@/components/admin/finance/settlements/layout';

import {
  SettlementLoadingState,
} from '@/components/admin/finance/settlements/shared';

// -----------------------------------------------------------------------------
// Loading
// -----------------------------------------------------------------------------

export default function AdminSettlementItemDetailsLoading() {
  return (
    <SettlementPageContainer size="2xl" className="py-6">
      <SettlementLoadingState rows={5} />
    </SettlementPageContainer>
  );
}
