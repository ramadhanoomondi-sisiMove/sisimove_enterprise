
import type {
  AdminSettlementAllocation,
} from '@/features/admin/finance/settlements';

import {
  SettlementAllocationTypeBadge,
  SettlementAmount,
  SettlementDate,
  SettlementPublicId,
} from '../shared';

import {
  SettlementAllocationTransactionLink,
} from './SettlementAllocationTransactionLink';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Allocation Details Panel
// -----------------------------------------------------------------------------
//
// Displays the complete allocation information currently exposed by the
// backend mapper. It does not infer destination-account details or transaction
// navigation routes.
// -----------------------------------------------------------------------------

export interface SettlementAllocationDetailsPanelProps {
  readonly allocation: AdminSettlementAllocation;
  readonly className?: string;
}

export function SettlementAllocationDetailsPanel({
  allocation,
  className,
}: SettlementAllocationDetailsPanelProps) {
  return (
    <section
      className={[
        'space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Allocation Details
        </h2>

        <SettlementAllocationTypeBadge
          type={allocation.type}
          size="md"
        />
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Allocation Public ID
          </dt>
          <dd>
            <SettlementPublicId value={allocation.publicId} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Settlement Item Public ID
          </dt>
          <dd>
            <SettlementPublicId
              value={allocation.settlementItemPublicId}
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Amount
          </dt>
          <dd className="text-sm font-semibold text-[var(--foreground)]">
            <SettlementAmount
              amount={allocation.amount}
              currency={allocation.currency}
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Currency
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {allocation.currency}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Account Public ID
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {allocation.accountPublicId ? (
              <SettlementPublicId value={allocation.accountPublicId} />
            ) : (
              <span className="text-[var(--foreground-muted)]">
                Not provided by the API
              </span>
            )}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Transaction
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            <SettlementAllocationTransactionLink
              transactionPublicId={allocation.transactionPublicId}
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Has Transaction
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {allocation.hasTransaction ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Created
          </dt>
          <dd>
            <SettlementDate value={allocation.createdAt} includeTime />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Last Updated
          </dt>
          <dd>
            <SettlementDate value={allocation.updatedAt} includeTime />
          </dd>
        </div>
      </dl>
    </section>
  );
}
