
import type { ReactNode } from 'react';

import type { AdminAccountingBalanceSheet } from '@/features/admin/finance/accounting/models';

import { AccountingAmount } from '../../shared';
import { AccountingReportSummary } from '../AccountingReportSummary';

export interface BalanceSheetSummaryProps {
  readonly report: AdminAccountingBalanceSheet;
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
  readonly className?: string;
}

export function BalanceSheetSummary({
  report,
  currency = 'KES',
  amountUnit = 'major',
  className,
}: BalanceSheetSummaryProps) {
  const metrics: {
    readonly key: string;
    readonly label: string;
    readonly value: ReactNode;
    readonly description: string;
  }[] = [
    {
      key: 'total-assets',
      label: 'Total Assets',
      value: (
        <AccountingAmount
          amount={report.totalAssets}
          currency={currency}
          unit={amountUnit}
        />
      ),
      description: `${report.assets.length} asset accounts`,
    },
    {
      key: 'total-liabilities',
      label: 'Total Liabilities',
      value: (
        <AccountingAmount
          amount={report.totalLiabilities}
          currency={currency}
          unit={amountUnit}
        />
      ),
      description: `${report.liabilities.length} liability accounts`,
    },
    {
      key: 'total-equity',
      label: 'Total Equity',
      value: (
        <AccountingAmount
          amount={report.totalEquity}
          currency={currency}
          unit={amountUnit}
        />
      ),
      description: `${report.equity.length} equity accounts`,
    },
  ];

  const difference = Math.abs(
    report.totalAssets -
      (report.totalLiabilities + report.totalEquity),
  );

  return (
    <AccountingReportSummary
      metrics={metrics}
      columns={3}
      balance={{
        isBalanced: report.isBalanced,
        totalDebit: report.totalAssets,
        totalCredit: report.totalLiabilities + report.totalEquity,
        difference,
        currency,
        amountUnit,
      }}
      title="Balance Sheet Summary"
      description="Financial position as at the reporting date."
      className={className}
    />
  );
}

export default BalanceSheetSummary;
