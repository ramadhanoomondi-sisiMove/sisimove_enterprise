
'use client';

import { useState } from 'react';

import {
  AdminAccountingReportsApi,
} from '@/features/admin/finance/accounting/api/admin-accounting-reports.api';

import {
  useAdminAccountingReports,
} from '@/features/admin/finance/accounting/hooks';

import type {
  AdminAccountingJournalRegister,
  AdminAccountingJournalRegisterRow,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-register.model';

import type {
  AdminAccountingReportQuery,
} from '@/features/admin/finance/accounting/models/admin-accounting-reports.model';

import type {
  AdminAccountingAccount,
} from '@/features/admin/finance/accounting/models/admin-accounting-account.model';

import type {
  AdminAccountingPeriod,
} from '@/features/admin/finance/accounting/models/admin-accounting-period.model';

import {
  AccountingReportHeader,
} from '../AccountingReportHeader';

import {
  AccountingReportFilters,
  type AccountingReportFilterChanges,
} from '../AccountingReportFilters';

import {
  AccountingReportExport,
} from '../AccountingReportExport';

import {
  AccountingReportSummary,
} from '../AccountingReportSummary';

import {
  AccountingAmount,
  AccountingLoadingState,
  AccountingErrorState,
} from '../../shared';

import {
  JournalRegisterTable,
} from './JournalRegisterTable';

// =============================================================================
// Props
// =============================================================================

export interface JournalRegisterReportProps {
  readonly filters: AdminAccountingReportQuery;
  readonly accounts?: readonly AdminAccountingAccount[];
  readonly periods?: readonly AdminAccountingPeriod[];
  readonly isLoadingAccounts?: boolean;
  readonly isLoadingPeriods?: boolean;
  readonly onFiltersChange: (
    updates: AccountingReportFilterChanges,
  ) => void;
  readonly onFiltersReset?: () => void;
  readonly className?: string;
}

// =============================================================================
// Export Columns
// =============================================================================

const exportColumns = [
  {
    id: 'journal-public-id',
    header: 'Journal ID',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.journalPublicId,
  },
  {
    id: 'status',
    header: 'Status',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.status,
  },
  {
    id: 'description',
    header: 'Description',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.description ?? '',
  },
  {
    id: 'source-type',
    header: 'Source type',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.sourceType ?? '',
  },
  {
    id: 'source-public-id',
    header: 'Source ID',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.sourcePublicId ?? '',
  },
  {
    id: 'total-debit',
    header: 'Total debit',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.totalDebit,
  },
  {
    id: 'total-credit',
    header: 'Total credit',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.totalCredit,
  },
  {
    id: 'created-at',
    header: 'Created at',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.createdAt,
  },
  {
    id: 'posted-at',
    header: 'Posted at',
    value: (row: AdminAccountingJournalRegisterRow) =>
      row.postedAt ?? '',
  },
];

// =============================================================================
// Component
// =============================================================================

export function JournalRegisterReport({
  filters,
  accounts = [],
  periods = [],
  isLoadingAccounts = false,
  isLoadingPeriods = false,
  onFiltersChange,
  onFiltersReset,
  className,
}: JournalRegisterReportProps) {
  const [reportsApi] = useState(
    () => new AdminAccountingReportsApi(),
  );

  // ---------------------------------------------------------------------------
  // Request Query
  // ---------------------------------------------------------------------------

  const requestQuery = new URLSearchParams();

  if (filters.dateRange?.from) {
    requestQuery.set(
      'entryDateFrom',
      filters.dateRange.from,
    );
  }

  if (filters.dateRange?.to) {
    requestQuery.set(
      'entryDateTo',
      filters.dateRange.to,
    );
  }

  if (filters.currency) {
    requestQuery.set('currency', filters.currency);
  }

  if (filters.periodPublicId) {
    requestQuery.set(
      'periodPublicId',
      filters.periodPublicId,
    );
  }

  // ---------------------------------------------------------------------------
  // Report Query
  // ---------------------------------------------------------------------------

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminAccountingReports(
    reportsApi,
    'journal-register',
    requestQuery,
  );

  const report = data as AdminAccountingJournalRegister | undefined;

  // ---------------------------------------------------------------------------
  // Balance Comparison
  // ---------------------------------------------------------------------------

  const difference = report
    ? Math.abs(report.totalDebits - report.totalCredits)
    : 0;

  const isBalanced = report
    ? report.totalDebits === report.totalCredits
    : false;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      className={[
        'space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <AccountingReportHeader
        title="Journal Register"
        description="Review journal entries, their statuses, source references, and debit and credit totals for the selected reporting period."
      />

      <AccountingReportFilters
        reportType="JOURNAL_REGISTER"
        filters={filters}
        accounts={accounts}
        periods={periods}
        isLoadingAccounts={isLoadingAccounts}
        isLoadingPeriods={isLoadingPeriods}
        onChange={onFiltersChange}
        onReset={onFiltersReset}
      />

      {isLoading && (
        <AccountingLoadingState
          rows={5}
          label="Loading journal register"
        />
      )}

      {isError && (
        <AccountingErrorState
          title="Unable to load Journal Register"
          description={
            error instanceof Error
              ? error.message
              : 'The Journal Register could not be retrieved.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void refetch();
            },
          }}
        />
      )}

      {report && !isError && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--foreground-secondary)]">
              {isFetching
                ? 'Refreshing report...'
                : `Reporting period: ${report.from} – ${report.to}`}
            </p>

            <AccountingReportExport
              filename="journal-register"
              title="Journal Register"
              columns={exportColumns}
              rows={report.rows}
              disabled={isFetching}
            />
          </div>

          <AccountingReportSummary
            title="Journal Register Summary"
            description="Debit and credit totals for the returned journal entries."
            columns={3}
            metrics={[
              {
                key: 'journal-count',
                label: 'Journal Entries',
                value: report.rows.length,
                description: 'Entries returned',
              },
              {
                key: 'total-debits',
                label: 'Total Debits',
                value: (
                  <AccountingAmount
                    amount={report.totalDebits}
                    currency={filters.currency ?? 'KES'}
                  />
                ),
                description: 'Backend-reported debit total',
              },
              {
                key: 'total-credits',
                label: 'Total Credits',
                value: (
                  <AccountingAmount
                    amount={report.totalCredits}
                    currency={filters.currency ?? 'KES'}
                  />
                ),
                description: 'Backend-reported credit total',
              },
            ]}
            balance={{
              isBalanced,
              totalDebit: report.totalDebits,
              totalCredit: report.totalCredits,
              difference,
              currency: filters.currency ?? 'KES',
              showTotals: true,
            }}
          />

          <JournalRegisterTable
            rows={report.rows}
            currency={filters.currency ?? 'KES'}
          />
        </>
      )}
    </section>
  );
}

export default JournalRegisterReport;
