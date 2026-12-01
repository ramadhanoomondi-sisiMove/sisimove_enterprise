
import { AccountingAmount } from '../../shared/AccountingAmount';
import { AccountingDate } from '../../shared/AccountingDate';

import { AccountingReportTable } from '../AccountingReportTable';
import type {
  AccountingReportTableColumn,
} from '../AccountingReportTable';

import type {
  AdminAccountingGeneralLedgerRow,
} from '@/features/admin/finance/accounting/models/admin-accounting-general-ledger.model';

export interface GeneralLedgerTableProps {
  readonly rows: readonly AdminAccountingGeneralLedgerRow[];
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
}

export function GeneralLedgerTable({
  rows,
  currency = 'KES',
  amountUnit = 'major',
}: GeneralLedgerTableProps) {
  const columns: readonly AccountingReportTableColumn<AdminAccountingGeneralLedgerRow>[] = [
    {
      id: 'entry-date',
      header: 'Entry date',
      render: (row) => (
        <AccountingDate value={row.entryDate} />
      ),
    },
    {
      id: 'description',
      header: 'Description',
      render: (row) => (
        <div>
          <p className="font-medium text-[var(--foreground)]">
            {row.description || 'No description'}
          </p>
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            Entry: {row.entryPublicId}
          </p>
          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Journal: {row.journalPublicId}
          </p>
        </div>
      ),
    },
    {
      id: 'debit',
      header: 'Debit',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.debit}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
    {
      id: 'credit',
      header: 'Credit',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.credit}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
    {
      id: 'running-balance',
      header: 'Running balance',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.runningBalance}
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
      getRowKey={(row) => row.entryPublicId}
      emptyTitle="No general ledger entries"
      emptyDescription="No journal entries were found for the selected account and reporting period."
      minWidth="900px"
      ariaLabel="General ledger report"
    />
  );
}
