
import { AccountingAmount } from '../../shared/AccountingAmount';
import { AccountingReportSummary } from '../AccountingReportSummary';
import type {
  AccountingReportSummaryMetric,
} from '../AccountingReportSummary';

import type {
  AdminAccountingGeneralLedger,
} from '@/features/admin/finance/accounting/models/admin-accounting-general-ledger.model';

export interface GeneralLedgerAccountSummaryProps {
  readonly report: AdminAccountingGeneralLedger;
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
}

export function GeneralLedgerAccountSummary({
  report,
  currency = 'KES',
  amountUnit = 'major',
}: GeneralLedgerAccountSummaryProps) {
  const metrics: readonly AccountingReportSummaryMetric[] = [
    {
      key: 'account',
      label: 'Account',
      value: report.accountName,
      description: `Account code: ${report.accountCode}`,
    },
    {
      key: 'closing-balance',
      label: 'Closing balance',
      value: 'Closing balance',
      description: `${currency} · ${amountUnit} units`,
      supportingContent: (
        <AccountingAmount
          amount={report.closingBalance}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
    {
      key: 'entry-count',
      label: 'Ledger entries',
      value: report.rows.length,
      description: 'Entries in the selected reporting period',
    },
  ];

  return (
    <AccountingReportSummary
      title="General Ledger Summary"
      description={`Reporting period: ${report.from} – ${report.to}`}
      metrics={metrics}
      columns={3}
    />
  );
}
