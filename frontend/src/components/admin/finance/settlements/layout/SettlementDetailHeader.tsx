// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Detail Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the identity and current status of a settlement.
// - Display its public reference and total amount.
// - Display its creation date.
// - Provide a slot for permitted settlement actions.
//
// Architecture:
// - Receives an already-mapped AdminSettlement model.
// - Reuses settlement shared presentation components.
// - Does not calculate lifecycle eligibility or execute operations.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementAmount,
  SettlementDate,
  SettlementPublicId,
  SettlementStatusBadge,
} from '../shared';

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface SettlementDetailHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  readonly settlement: AdminSettlement;
  readonly actions?: ReactNode;
}

// -----------------------------------------------------------------------------
// Settlement Detail Header
// -----------------------------------------------------------------------------

export function SettlementDetailHeader({
  settlement,
  actions,
  className,
  ...props
}: SettlementDetailHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex',
        'flex-col',
        'gap-5',
        'border-b',
        'border-[var(--border-subtle)]',
        'pb-5',
        'lg:flex-row',
        'lg:items-start',
        'lg:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
            Settlement details
          </h1>

          <SettlementStatusBadge status={settlement.status} />
        </div>

        <SettlementPublicId value={settlement.publicId} />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-[var(--foreground-muted)]">
              Total amount
            </span>

            <SettlementAmount
              amount={settlement.totalAmount}
              currency={settlement.currency}
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[var(--foreground-muted)]">
              Created
            </span>

            <SettlementDate value={settlement.createdAt} />
          </div>
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}