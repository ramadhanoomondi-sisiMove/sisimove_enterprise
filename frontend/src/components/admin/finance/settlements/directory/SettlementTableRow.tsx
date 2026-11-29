
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present one settlement record in the directory.
// - Display settlement identity, lifecycle, amount and audit information.
// - Navigate to the settlement detail page.
//
// Architecture:
// - Presentation-focused.
// - Uses ADMIN_ROUTES for canonical route construction.
// - Does not execute settlement operations.
// -----------------------------------------------------------------------------

import Link from 'next/link';

import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  SettlementAmount,
  SettlementDate,
  SettlementPublicId,
  SettlementStatusBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementTableRowProps {
  readonly settlement: AdminSettlement;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementTableRow({
  settlement,
}: SettlementTableRowProps) {
  const settlementHref = ADMIN_ROUTES.FINANCE_SETTLEMENT(
    settlement.publicId,
  );

  return (
    <tr className="transition-colors hover:bg-[var(--surface-muted)]">

      {/* Settlement Identity */}

      <td className="px-4 py-3">
        <Link
          href={settlementHref}
          className={[
            'inline-flex items-center',
            'rounded-sm',
            'font-medium',
            'text-[var(--primary)]',
            'underline-offset-4',
            'hover:underline',
            'focus-visible:outline-none',
            'focus-visible:ring-2',
            'focus-visible:ring-[var(--ring)]',
          ].join(' ')}
          aria-label={`View settlement ${settlement.publicId}`}
        >
          <SettlementPublicId value={settlement.publicId} />
        </Link>
      </td>

      {/* Lifecycle Status */}

      <td className="px-4 py-3">
        <SettlementStatusBadge
          status={settlement.status}
        />
      </td>

      {/* Total Amount */}

      <td className="px-4 py-3 text-right">
        <SettlementAmount
          amount={settlement.totalAmount}
          currency={settlement.currency}
        />
      </td>

      {/* Item Count */}

      <td className="px-4 py-3 text-right text-sm tabular-nums text-[var(--foreground-secondary)]">
        {settlement.itemCount.toLocaleString()}
      </td>

      {/* Allocated Amount */}

      <td className="px-4 py-3 text-right">
        <SettlementAmount
          amount={settlement.allocatedAmount}
          currency={settlement.currency}
        />
      </td>

      {/* Last Updated */}

      <td className="px-4 py-3">
        <SettlementDate
          value={settlement.updatedAt}
          includeTime
        />
      </td>

    </tr>
  );
}
