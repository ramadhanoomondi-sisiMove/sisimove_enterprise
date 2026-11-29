
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the settlement item detail page.
// - Display identity, reference, amount, allocation and lifecycle information.
// - Expose item operations through the existing actions menu.
//
// Architecture:
// - Receives an already loaded settlement item.
// - Does not fetch or mutate item data directly.
// - Does not determine operation eligibility.
// - Backend endpoints remain authoritative for allocation permissions and rules.
// -----------------------------------------------------------------------------

import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementItemActionsMenu,
} from '../operations';

import {
  SettlementItemIdentityPanel,
} from './SettlementItemIdentityPanel';

import {
  SettlementItemReferencePanel,
} from './SettlementItemReferencePanel';

import {
  SettlementItemAmountPanel,
} from './SettlementItemAmountPanel';

import {
  SettlementItemAllocationsPanel,
} from './SettlementItemAllocationsPanel';

import {
  SettlementItemLifecyclePanel,
} from './SettlementItemLifecyclePanel';

import {
  SettlementItemAuditInformation,
} from './SettlementItemAuditInformation';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementItemDetailsLayoutProps {
  readonly item: AdminSettlementItem;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementItemDetailsLayout({
  item,
  className,
}: SettlementItemDetailsLayoutProps) {
  return (
    <div
      className={[
        'space-y-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Item Header and Operations */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <p className="text-sm text-[var(--foreground-secondary)]">
            Financial Settlement Item
          </p>

          <h1 className="break-all text-xl font-semibold text-[var(--foreground)]">
            {item.publicId}
          </h1>
        </div>

        <SettlementItemActionsMenu
          settlementPublicId={item.settlementPublicId}
          itemPublicId={item.publicId}
        />
      </div>

      {/* Identity and Reference */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SettlementItemIdentityPanel item={item} />
        <SettlementItemReferencePanel item={item} />
      </div>

      {/* Financial Summary */}

      <SettlementItemAmountPanel item={item} />

      {/* Allocations */}

      <SettlementItemAllocationsPanel item={item} />

      {/* Lifecycle and Audit */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SettlementItemLifecyclePanel item={item} />
        <SettlementItemAuditInformation item={item} />
      </div>
    </div>
  );
}
