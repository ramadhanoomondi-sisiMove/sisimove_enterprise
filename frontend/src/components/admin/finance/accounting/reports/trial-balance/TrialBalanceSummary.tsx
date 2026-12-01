
import { AccountingReportSummary } from '../AccountingReportSummary';
import type {
  AccountingReportSummaryMetric,
} from '../AccountingReportSummary';

import type {
  AdminAccountingTrialBalance,
} from '@/features/admin/finance/accounting/models';

export interface TrialBalanceSummaryProps {
  readonly report: AdminAccountingTrialBalance;
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
}

export function TrialBalanceSummary({
  report,
  currency = 'KES',
  amountUnit = 'major',
}: TrialBalanceSummaryProps) {
  const metrics: readonly AccountingReportSummaryMetric[] = [
    {
      key: 'total-debits',
      label: 'Total debits',
      value: report.totalDebits,
      description: `${currency} · ${amountUnit} units`,
    },
    {
      key: 'total-credits',
      label: 'Total credits',
      value: report.totalCredits,
      description: `${currency} · ${amountUnit} units`,
    },
    {
      key: 'account-count',
      label: 'Accounts included',
      value: report.rows.length,
      description: 'Accounts included in this trial balance',
    },
  ];

  return (
    <AccountingReportSummary
      title="Trial Balance Summary"
      description={`Balances as of ${report.asOf}`}
      metrics={metrics}
    />
  );
}
