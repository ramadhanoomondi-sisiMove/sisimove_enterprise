
import { AccountingAmount } from '../../shared/AccountingAmount';
import { AccountingReportTable } from '../AccountingReportTable';
import type { AccountingReportTableColumn } from '../AccountingReportTable';

import type {
  AdminAccountingTrialBalanceRow,
} from '@/features/admin/finance/accounting/models';

export interface TrialBalanceTableProps {
  readonly rows: readonly AdminAccountingTrialBalanceRow[];
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
}

export function TrialBalanceTable({
  rows,
  currency = 'KES',
  amountUnit = 'major',
}: TrialBalanceTableProps) {
  const columns: readonly AccountingReportTableColumn<AdminAccountingTrialBalanceRow>[] = [
    {
      id: 'account-code',
      header: 'Account code',
      render: (row) => (
        <span className="font-medium text-[var(--foreground)]">
          {row.accountCode}
        </span>
      ),
    },
    {
      id: 'account-name',
      header: 'Account name',
      render: (row) => (
        <div>
          <p className="font-medium text-[var(--foreground)]">
            {row.accountName}
          </p>
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            {row.accountType}
          </p>
        </div>
      ),
    },
    {
      id: 'debit-total',
      header: 'Debit',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.debitTotal}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
    {
      id: 'credit-total',
      header: 'Credit',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.creditTotal}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
    {
      id: 'balance',
      header: 'Balance',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.balance}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
  ];

  return (
    <AccountingReportTable
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.accountPublicId}
      emptyTitle="No trial balance entries"
      emptyDescription="No account balances were found for the selected reporting date."
      minWidth="800px"
      ariaLabel="Trial balance report"
    />
  );
}
