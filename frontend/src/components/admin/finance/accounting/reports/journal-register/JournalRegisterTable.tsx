
import type {
  AdminAccountingJournalRegisterRow,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-register.model';

import {
  AccountingAmount,
  AccountingDate,
  AccountingEmptyState,
} from '../../shared';

import {
  AccountingReportTable,
} from '../AccountingReportTable';

import type {
  AccountingReportTableColumn,
} from '../AccountingReportTable';

// =============================================================================
// Props
// =============================================================================

export interface JournalRegisterTableProps {
  readonly rows: readonly AdminAccountingJournalRegisterRow[];
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JournalRegisterTable({
  rows,
  currency = 'KES',
  amountUnit = 'major',
  className,
}: JournalRegisterTableProps) {
  const columns: readonly AccountingReportTableColumn<AdminAccountingJournalRegisterRow>[] = [
    {
      id: 'created-at',
      header: 'Created',
      render: (row) => (
        <AccountingDate value={row.createdAt} includeTime />
      ),
    },
    {
      id: 'journal',
      header: 'Journal',
      render: (row) => (
        <div className="space-y-1">
          <span className="font-medium text-[var(--foreground)]">
            {row.journalPublicId}
          </span>

          {row.description && (
            <p className="text-xs text-[var(--foreground-secondary)]">
              {row.description}
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      render: (row) => (
        <span className="text-sm text-[var(--foreground-secondary)]">
          {row.status}
        </span>
      ),
    },
    {
      id: 'source',
      header: 'Source',
      render: (row) => (
        <div className="space-y-1">
          <span className="text-sm text-[var(--foreground)]">
            {row.sourceType ?? '—'}
          </span>

          {row.sourcePublicId && (
            <p className="break-all text-xs text-[var(--foreground-muted)]">
              {row.sourcePublicId}
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'debit',
      header: 'Debit',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.totalDebit}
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
          amount={row.totalCredit}
          currency={currency}
          unit={amountUnit}
        />
      ),
    },
    {
      id: 'posted-at',
      header: 'Posted',
      render: (row) => row.postedAt ? (
        <AccountingDate value={row.postedAt} includeTime />
      ) : (
        <span className="text-[var(--foreground-muted)]">—</span>
      ),
    },
  ];

  if (rows.length === 0) {
    return (
      <AccountingEmptyState
        title="No journal entries"
        description="No journal entries were returned for the selected reporting period."
        className={className}
      />
    );
  }

  return (
    <div className={className}>
      <AccountingReportTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.journalPublicId}
        emptyTitle="No journal entries"
        emptyDescription="No journal entries were returned for this reporting period."
        minWidth="1000px"
        ariaLabel="Journal register"
      />
    </div>
  );
}

export default JournalRegisterTable;
