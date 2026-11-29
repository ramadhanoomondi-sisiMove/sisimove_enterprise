
// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Details Loading State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the loading UI while the settlement detail route loads.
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

export default function AdminSettlementDetailsLoading() {
  return (
    <SettlementPageContainer size="2xl" className="py-6">
      <SettlementLoadingState rows={5} />
    </SettlementPageContainer>
  );
}
