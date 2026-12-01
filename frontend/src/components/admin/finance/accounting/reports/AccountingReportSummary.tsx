
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Accounting Report Summary
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present report summary metrics.
 * - Display optional debit/credit balance information.
 * - Reuse the shared Accounting metric components.
 *
 * Non-responsibilities:
 * - Calculate financial values.
 * - Derive report totals.
 * - Determine accounting balance status.
 * - Fetch report data.
 *
 * Architecture:
 * - Metric values are supplied by the report-specific parent.
 * - Balance information is supplied by the report-specific parent.
 * - Shared components own metric and balance presentation.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

// =============================================================================
// Shared Accounting Components
// =============================================================================

import {
  AccountingMetricCard,
} from '../overview/AccountingMetricCard';

import {
  AccountingMetricGrid,
} from '../overview/AccountingMetricGrid';

import {
  AccountingBalanceIndicator,
} from '../shared/AccountingBalanceIndicator';

// =============================================================================
// Types
// =============================================================================

export interface AccountingReportSummaryMetric {
  readonly key: string;
  readonly label: string;
  readonly value: ReactNode;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly supportingContent?: ReactNode;
}

export interface AccountingReportBalanceSummary {
  readonly isBalanced: boolean;
  readonly totalDebit: number;
  readonly totalCredit: number;
  readonly difference: number;
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
  readonly showTotals?: boolean;
}

export interface AccountingReportSummaryProps {
  readonly metrics: readonly AccountingReportSummaryMetric[];

  readonly columns?: 2 | 3 | 4;

  readonly balance?: AccountingReportBalanceSummary;

  readonly title?: string;

  readonly description?: string;

  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AccountingReportSummary({
  metrics,
  columns = 4,
  balance,
  title,
  description,
  className,
}: AccountingReportSummaryProps) {
  if (metrics.length === 0 && !balance) {
    return null;
  }

  return (
    <section
      aria-label={title ?? 'Accounting report summary'}
      className={[
        'space-y-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      {(title || description) && (
        <div className="space-y-1">
          {title && (
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              {title}
            </h3>
          )}

          {description && (
            <p className="text-sm text-[var(--foreground-secondary)]">
              {description}
            </p>
          )}
        </div>
      )}

      {metrics.length > 0 && (
        <AccountingMetricGrid columns={columns}>
          {metrics.map((metric) => (
            <AccountingMetricCard
              key={metric.key}
              label={metric.label}
              value={metric.value}
              description={metric.description}
              icon={metric.icon}
              supportingContent={metric.supportingContent}
            />
          ))}
        </AccountingMetricGrid>
      )}

      {balance && (
        <AccountingBalanceIndicator
          isBalanced={balance.isBalanced}
          totalDebit={balance.totalDebit}
          totalCredit={balance.totalCredit}
          difference={balance.difference}
          currency={balance.currency}
          amountUnit={balance.amountUnit}
          showTotals={balance.showTotals}
        />
      )}
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingReportSummary;
