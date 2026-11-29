
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Financial Settlements Control Center
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the Financial Settlements control-center header.
// - Show settlement metrics and operational summaries.
// - Delegate settlement search, filtering, pagination and operations
//   to SettlementDirectory.
// - Maintain a consistent finance control-center layout.
//
// Architecture:
// - SettlementOverview owns overview data presentation.
// - SettlementDirectory owns collection presentation and interactions.
// - Feature hooks own API access and server-state management.
// - Backend permissions and lifecycle rules remain authoritative.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Layout
// -----------------------------------------------------------------------------

import {
  SettlementPageContainer,
  SettlementControlCenterHeader,
} from '@/components/admin/finance/settlements/layout';

// -----------------------------------------------------------------------------
// Overview
// -----------------------------------------------------------------------------

import {
  SettlementOverview,
} from '@/components/admin/finance/settlements/overview';

// -----------------------------------------------------------------------------
// Directory
// -----------------------------------------------------------------------------

import {
  SettlementDirectory,
} from '@/components/admin/finance/settlements/directory';

// =============================================================================
// Page
// =============================================================================

export default function AdminSettlementsPage() {
  return (
    <SettlementPageContainer
      size="2xl"
      className="py-6"
    >
      <div className="space-y-6">

        {/* Control Center Header */}

        <SettlementControlCenterHeader
          title="Financial Settlements"
          description="Monitor settlement processing, allocation activity, outstanding balances, and settlement outcomes across the sisiMove platform."
        />

        {/* Settlement Overview */}

        <SettlementOverview />

        {/* Settlement Directory */}

        <SettlementDirectory />

      </div>
    </SettlementPageContainer>
  );
}
