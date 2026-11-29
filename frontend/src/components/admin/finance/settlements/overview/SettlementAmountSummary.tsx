
import type { AdminSettlement } from '@/features/admin/finance/settlements';

import { SettlementAmount } from '../shared';
import { SettlementSectionHeader } from '../layout';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Amount Summary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Summarize total, allocated and remaining settlement amounts.
// - Keep summaries separated by currency.
//
// Architecture:
// - Uses monetary values supplied by the settlement models.
// - Amounts are formatted through the shared minor-unit formatter.
// - Does not perform currency conversion.
// -----------------------------------------------------------------------------

interface CurrencyAmountSummary {
  readonly currency: string;
  readonly totalAmount: number;
  readonly allocatedAmount: number;
  readonly remainingAmount: number;
}

export interface SettlementAmountSummaryProps {
  readonly settlements: readonly AdminSettlement[];
  readonly className?: string;
}

function summarizeByCurrency(
  settlements: readonly AdminSettlement[],
): CurrencyAmountSummary[] {
  const summaries = new Map<string, CurrencyAmountSummary>();

  for (const settlement of settlements) {
    const current = summaries.get(settlement.currency) ?? {
      currency: settlement.currency,
      totalAmount: 0,
      allocatedAmount: 0,
      remainingAmount: 0,
    };

    summaries.set(settlement.currency, {
      currency: settlement.currency,
      totalAmount: current.totalAmount + settlement.totalAmount,
      allocatedAmount: current.allocatedAmount + settlement.allocatedAmount,
      remainingAmount: current.remainingAmount + settlement.remainingAmount,
    });
  }

  return Array.from(summaries.values()).sort(
    (a, b) => a.currency.localeCompare(b.currency),
  );
}

export function SettlementAmountSummary({
  settlements,
  className,
}: SettlementAmountSummaryProps) {
  const summaries = summarizeByCurrency(settlements);

  return (
    <section
      className={[
        'rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--surface)] p-4 sm:p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <SettlementSectionHeader
        title="Amount summary"
        description="Settlement amounts grouped by currency."
      />

      {summaries.length === 0 ? (
        <p className="mt-5 text-sm text-[var(--foreground-muted)]">
          No settlement amounts are available.
        </p>
      ) : (
        <div className="mt-5 space-y-5">
          {summaries.map((summary) => (
            <div
              key={summary.currency}
              className="space-y-3"
            >
              <h3 className="text-sm font-semibold text-[var(--foreground)]">
                {summary.currency}
              </h3>

              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[var(--foreground-muted)]">
                    Total amount
                  </dt>
                  <dd className="mt-1">
                    <SettlementAmount
                      amount={summary.totalAmount}
                      currency={summary.currency}
                    />
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[var(--foreground-muted)]">
                    Allocated amount
                  </dt>
                  <dd className="mt-1">
                    <SettlementAmount
                      amount={summary.allocatedAmount}
                      currency={summary.currency}
                    />
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[var(--foreground-muted)]">
                    Remaining amount
                  </dt>
                  <dd className="mt-1">
                    <SettlementAmount
                      amount={summary.remainingAmount}
                      currency={summary.currency}
                    />
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
