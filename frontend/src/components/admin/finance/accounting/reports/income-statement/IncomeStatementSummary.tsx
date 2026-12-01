
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Income Statement Summary
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present income statement financial totals.
 * - Display revenue, expenses and net income.
 * - Reuse shared accounting summary and amount components.
 *
 * Non-responsibilities:
 * - Calculate financial statement totals.
 * - Derive net income.
 * - Determine accounting classifications.
 * - Fetch report data.
 *
 * Architecture:
 * - Financial values are supplied by the backend report.
 * - Currency formatting belongs to AccountingAmount.
 * - Shared metric presentation belongs to AccountingReportSummary.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AccountingAmount,
} from '../../shared/AccountingAmount';

import {
  AccountingReportSummary,
} from '../AccountingReportSummary';

import type {
  AccountingReportSummaryMetric,
} from '../AccountingReportSummary';

import type {
  AdminAccountingIncomeStatement,
} from '@/features/admin/finance/accounting/models/admin-accounting-income-statement.model';

// =============================================================================
// Types
// =============================================================================

export interface IncomeStatementSummaryProps {
  readonly report: AdminAccountingIncomeStatement;
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
}

// =============================================================================
// Component
// =============================================================================

export function IncomeStatementSummary({
  report,
  currency = 'KES',
  amountUnit = 'major',
}: IncomeStatementSummaryProps) {
  const metrics: readonly AccountingReportSummaryMetric[] = [
    {
      key: 'total-revenue',
      label: 'Total revenue',
      value: (
        <AccountingAmount
          amount={report.totalRevenue}
          currency={currency}
          unit={amountUnit}
        />
      ),
      description: 'Revenue for the reporting period',
    },
    {
      key: 'total-expenses',
      label: 'Total expenses',
      value: (
        <AccountingAmount
          amount={report.totalExpenses}
          currency={currency}
          unit={amountUnit}
        />
      ),
      description: 'Expenses for the reporting period',
    },
    {
      key: 'net-income',
      label: 'Net income',
      value: (
        <AccountingAmount
          amount={report.netIncome}
          currency={currency}
          unit={amountUnit}
        />
      ),
      description:
        report.netIncome >= 0
          ? 'Net profit for the reporting period'
          : 'Net loss for the reporting period',
    },
  ];

  return (
    <AccountingReportSummary
      title="Income Statement Summary"
      description={`Reporting period: ${report.from} – ${report.to}`}
      metrics={metrics}
      columns={3}
    />
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default IncomeStatementSummary;
