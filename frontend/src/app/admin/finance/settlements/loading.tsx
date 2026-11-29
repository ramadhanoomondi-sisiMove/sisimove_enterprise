
// -----------------------------------------------------------------------------
// sisiMove Admin — Financial Settlements Loading Route
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide the route-level loading presentation.
// - Reuse the settlement page layout and loading state.
//
// Architecture:
// - No data fetching.
// - No local state.
// - No duplicated loading skeleton implementation.
// -----------------------------------------------------------------------------

import {
  SettlementControlCenterHeader,
  SettlementLoadingState,
  SettlementPageContainer,
} from '@/components/admin/finance/settlements';

export default function FinancialSettlementsLoading() {
  return (
    <SettlementPageContainer size="2xl">
      <SettlementControlCenterHeader />

      <div className="mt-6 space-y-6">
        <div className="h-6 w-40 animate-pulse rounded bg-[var(--background-muted)]" />

        <SettlementLoadingState rows={5} />
      </div>
    </SettlementPageContainer>
  );
}
