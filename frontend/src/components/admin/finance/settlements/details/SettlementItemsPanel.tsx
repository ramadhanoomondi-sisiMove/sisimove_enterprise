
import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  SettlementAmount,
  SettlementEmptyState,
  SettlementItemStatusBadge,
  SettlementItemLink,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Items Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the items belonging to a settlement.
// - Display item references, amounts and lifecycle status.
// - Link each item to its nested detail page.
//
// Architecture:
// - Receives items through the parent settlement aggregate.
// - Does not fetch individual items.
// - Uses canonical nested settlement item routes.
// - Does not calculate settlement lifecycle or authorization rules.
// -----------------------------------------------------------------------------

export interface SettlementItemsPanelProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementItemsPanel({
  settlement,
  className,
}: SettlementItemsPanelProps) {
  const sectionClassName = [
    'space-y-4',
    className,
  ].filter(Boolean).join(' ');

  if (!settlement.hasItems || settlement.items.length === 0) {
    return (
      <section
        aria-labelledby="settlement-items-heading"
        className={sectionClassName}
      >
        <div>
          <h2
            id="settlement-items-heading"
            className="text-base font-semibold text-foreground"
          >
            Settlement Items
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Items included in this settlement.
          </p>
        </div>

        <SettlementEmptyState
          title="No settlement items"
          description="There are currently no items associated with this settlement."
        />
      </section>
    );
  }

  return (
    <section
      aria-labelledby="settlement-items-heading"
      className={sectionClassName}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Section Header */}
      {/* ------------------------------------------------------------------- */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="settlement-items-heading"
            className="text-base font-semibold text-foreground"
          >
            Settlement Items
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Individual references and allocation records included in this settlement.
          </p>
        </div>

        <span className="text-sm tabular-nums text-[var(--foreground-muted)]">
          {settlement.itemCount.toLocaleString()} items
        </span>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Items Table */}
      {/* ------------------------------------------------------------------- */}

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]">
        <table className="w-full min-w-[800px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Item reference
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Status
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Amount
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Allocated
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Remaining
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Allocations
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border-subtle)]">
            {settlement.items.map((item) => {
              const itemHref = ADMIN_ROUTES.FINANCE_SETTLEMENT_ITEM(
                settlement.publicId,
                item.publicId,
              );

              return (
                <tr
                  key={item.publicId}
                  className="transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <SettlementItemLink
                        href={itemHref}
                        publicId={item.publicId}
                      />

                      <p className="text-xs text-[var(--foreground-muted)]">
                        {item.referenceType}: {item.referencePublicId}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <SettlementItemStatusBadge
                      status={item.status}
                    />
                  </td>

                  <td className="px-4 py-3 text-right">
                    <SettlementAmount
                      amount={item.amount}
                      currency={item.currency}
                    />
                  </td>

                  <td className="px-4 py-3 text-right">
                    <SettlementAmount
                      amount={item.allocatedAmount}
                      currency={item.currency}
                    />
                  </td>

                  <td className="px-4 py-3 text-right">
                    <SettlementAmount
                      amount={item.remainingAmount}
                      currency={item.currency}
                    />
                  </td>

                  <td className="px-4 py-3 text-right text-sm tabular-nums text-[var(--foreground-secondary)]">
                    {item.allocationCount.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
