
import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementCurrency,
  SettlementPublicId,
  SettlementStatusBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Identity Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display settlement identification information.
// - Display settlement status and currency.
//
// Architecture:
// - Presentation only.
// - Does not determine lifecycle eligibility.
// -----------------------------------------------------------------------------

export interface SettlementIdentityPanelProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

export function SettlementIdentityPanel({
  settlement,
  className,
}: SettlementIdentityPanelProps) {
  return (
    <section
      aria-labelledby="settlement-identity-heading"
      className={[
        'space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <h2
          id="settlement-identity-heading"
          className="text-base font-semibold text-foreground"
        >
          Settlement Identity
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Identification and classification of this settlement.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Settlement public ID
          </dt>

          <dd>
            <SettlementPublicId value={settlement.publicId} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Status
          </dt>

          <dd>
            <SettlementStatusBadge status={settlement.status} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Currency
          </dt>

          <dd className="text-sm font-medium text-foreground">
            <SettlementCurrency currency={settlement.currency} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Item count
          </dt>

          <dd className="text-sm font-medium tabular-nums text-foreground">
            {settlement.itemCount.toLocaleString()}
          </dd>
        </div>

      </dl>
    </section>
  );
}
