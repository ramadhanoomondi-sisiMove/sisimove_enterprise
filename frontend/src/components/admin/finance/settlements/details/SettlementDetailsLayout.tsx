
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the settlement detail page.
// - Display settlement identity, financial, allocation and lifecycle panels.
// - Expose settlement operations through the existing actions menu.
//
// Architecture:
// - Receives an already loaded settlement aggregate.
// - Does not fetch or mutate settlement data directly.
// - Does not determine operation eligibility.
// - Settlement operations are submitted to their respective backend endpoints.
// - Backend role and permission guards remain authoritative.
// - Child panels remain presentation-focused.
// -----------------------------------------------------------------------------

import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementActionsMenu,
} from '@/components/admin/finance/settlements/operations';

import {
  SettlementDetailHeader,
} from '../layout';

import {
  SettlementIdentityPanel,
} from './SettlementIdentityPanel';

import {
  SettlementAmountPanel,
} from './SettlementAmountPanel';

import {
  SettlementAllocationSummaryPanel,
} from './SettlementAllocationSummaryPanel';

import {
  SettlementItemsPanel,
} from './SettlementItemsPanel';

import {
  SettlementLifecyclePanel,
} from './SettlementLifecyclePanel';

import {
  SettlementAuditInformation,
} from './SettlementAuditInformation';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementDetailsLayoutProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementDetailsLayout({
  settlement,
  className,
}: SettlementDetailsLayoutProps) {
  return (
    <div
      className={[
        'space-y-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Settlement Header and Operations */}

      <SettlementDetailHeader
        settlement={settlement}
        actions={
          <SettlementActionsMenu
            settlement={settlement}
          />
        }
      />

      {/* Identity and Financial Summary */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SettlementIdentityPanel
          settlement={settlement}
        />

        <SettlementAmountPanel
          settlement={settlement}
        />
      </div>

      {/* Allocation Summary */}

      <SettlementAllocationSummaryPanel
        settlement={settlement}
      />

      {/* Settlement Items */}

      <SettlementItemsPanel
        settlement={settlement}
      />

      {/* Lifecycle and Audit Information */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SettlementLifecyclePanel
          settlement={settlement}
        />

        <SettlementAuditInformation
          settlement={settlement}
        />
      </div>
    </div>
  );
}
