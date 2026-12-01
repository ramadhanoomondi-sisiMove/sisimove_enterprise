
'use client';

import { useState } from 'react';

import {
  AdminAccountingReportsApi,
} from '@/features/admin/finance/accounting/api/admin-accounting-reports.api';

import {
  useAdminAccountingReports,
} from '@/features/admin/finance/accounting/hooks';

import type {
  AdminAccountingIncomeStatement,
  AdminAccountingIncomeStatementLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-income-statement.model';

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
  AccountingReportTable,
} from '../AccountingReportTable';

import type {
  AccountingReportTableColumn,
} from '../AccountingReportTable';

import {
  AccountingAmount,
  AccountingLoadingState,
  AccountingErrorState,
} from '../../shared';

import {
  IncomeStatementSummary,
} from './IncomeStatementSummary';

// =============================================================================
// Types
// =============================================================================

interface IncomeStatementExportRow {
  readonly category: 'Revenue' | 'Expense';
  readonly accountCode: string;
  readonly accountName: string;
  readonly amount: number;
}

// =============================================================================
// Props
// =============================================================================

export interface IncomeStatementReportProps {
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
// Component
// =============================================================================

export function IncomeStatementReport({
  filters,
  accounts = [],
  periods = [],
  isLoadingAccounts = false,
  isLoadingPeriods = false,
  onFiltersChange,
  onFiltersReset,
  className,
}: IncomeStatementReportProps) {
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
    'income-statement',
    requestQuery,
  );

  const report = data as AdminAccountingIncomeStatement | undefined;

  // ---------------------------------------------------------------------------
  // Export Data
  // ---------------------------------------------------------------------------

  const exportRows: readonly IncomeStatementExportRow[] = report
    ? [
        ...report.revenue.map((line) => ({
          category: 'Revenue' as const,
          accountCode: line.accountCode,
          accountName: line.accountName,
          amount: line.amount,
        })),
        ...report.expenses.map((line) => ({
          category: 'Expense' as const,
          accountCode: line.accountCode,
          accountName: line.accountName,
          amount: line.amount,
        })),
      ]
    : [];

  const exportFileColumns = [
    {
      id: 'category',
      header: 'Category',
      value: (row: IncomeStatementExportRow) => row.category,
    },
    {
      id: 'account-code',
      header: 'Account code',
      value: (row: IncomeStatementExportRow) => row.accountCode,
    },
    {
      id: 'account-name',
      header: 'Account name',
      value: (row: IncomeStatementExportRow) => row.accountName,
    },
    {
      id: 'amount',
      header: 'Amount',
      value: (row: IncomeStatementExportRow) => row.amount,
    },
  ];

  // ---------------------------------------------------------------------------
  // Report Line Columns
  // ---------------------------------------------------------------------------

  const lineColumns: readonly AccountingReportTableColumn<AdminAccountingIncomeStatementLine>[] = [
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
      render: (row) => row.accountName,
    },
    {
      id: 'amount',
      header: 'Amount',
      align: 'right',
      render: (row) => (
        <AccountingAmount
          amount={row.amount}
          currency={filters.currency ?? 'KES'}
        />
      ),
    },
  ];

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
        title="Income Statement"
        description="Review revenue, expenses, and net income for the selected reporting period."
      />

      <AccountingReportFilters
        reportType="INCOME_STATEMENT"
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
          label="Loading income statement"
        />
      )}

            {isError && (
            <AccountingErrorState
                title="Unable to load Income Statement"
                description={
                error instanceof Error
                    ? error.message
                    : 'The Income Statement could not be retrieved.'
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
              filename="income-statement"
              title="Income Statement"
              columns={exportFileColumns}
              rows={exportRows}
              disabled={isFetching}
            />
          </div>

          <IncomeStatementSummary
            report={report}
            currency={filters.currency ?? 'KES'}
          />

          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Revenue
            </h3>

            <AccountingReportTable
              columns={lineColumns}
              rows={report.revenue}
              getRowKey={(row) => row.accountCode}
              emptyTitle="No revenue entries"
              emptyDescription="No revenue accounts were returned for this reporting period."
              minWidth="600px"
              ariaLabel="Income statement revenue"
            />
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Expenses
            </h3>

            <AccountingReportTable
              columns={lineColumns}
              rows={report.expenses}
              getRowKey={(row) => row.accountCode}
              emptyTitle="No expense entries"
              emptyDescription="No expense accounts were returned for this reporting period."
              minWidth="600px"
              ariaLabel="Income statement expenses"
            />
          </section>
        </>
      )}
    </section>
  );
}

export default IncomeStatementReport;
