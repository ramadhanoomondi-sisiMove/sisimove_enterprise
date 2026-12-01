
'use client';

import { useState } from 'react';

import {
  AdminAccountingReportsApi,
} from '@/features/admin/finance/accounting/api/admin-accounting-reports.api';

import {
  useAdminAccountingReports,
} from '@/features/admin/finance/accounting/hooks';

import type {
  AdminAccountingBalanceSheet,
  AdminAccountingBalanceSheetLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-balance-sheet.model';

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
  BalanceSheetSummary,
} from './BalanceSheetSummary';

// =============================================================================
// Types
// =============================================================================

type BalanceSheetCategory =
  | 'Assets'
  | 'Liabilities'
  | 'Equity';

interface BalanceSheetExportRow {
  readonly category: BalanceSheetCategory;
  readonly accountCode: string;
  readonly accountName: string;
  readonly amount: number;
}

// =============================================================================
// Props
// =============================================================================

export interface BalanceSheetReportProps {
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

export function BalanceSheetReport({
  filters,
  accounts = [],
  periods = [],
  isLoadingAccounts = false,
  isLoadingPeriods = false,
  onFiltersChange,
  onFiltersReset,
  className,
}: BalanceSheetReportProps) {
  const [reportsApi] = useState(
    () => new AdminAccountingReportsApi(),
  );

  // ---------------------------------------------------------------------------
  // Request Query
  // ---------------------------------------------------------------------------

  const requestQuery = new URLSearchParams();

  if (filters.asOfDate) {
    requestQuery.set('asOfDate', filters.asOfDate);
  }

  if (filters.currency) {
    requestQuery.set('currency', filters.currency);
  }

  if (filters.periodPublicId) {
    requestQuery.set('periodPublicId', filters.periodPublicId);
  }

  const isQueryValid = Boolean(filters.asOfDate);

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
    'balance-sheet',
    requestQuery,
    isQueryValid,
  );

  const report = data as AdminAccountingBalanceSheet | undefined;

  // ---------------------------------------------------------------------------
  // Export Data
  // ---------------------------------------------------------------------------

  const exportRows: readonly BalanceSheetExportRow[] = report
    ? [
        ...report.assets.map((line) => ({
          category: 'Assets' as const,
          accountCode: line.accountCode,
          accountName: line.accountName,
          amount: line.amount,
        })),
        ...report.liabilities.map((line) => ({
          category: 'Liabilities' as const,
          accountCode: line.accountCode,
          accountName: line.accountName,
          amount: line.amount,
        })),
        ...report.equity.map((line) => ({
          category: 'Equity' as const,
          accountCode: line.accountCode,
          accountName: line.accountName,
          amount: line.amount,
        })),
      ]
    : [];

  const exportColumns = [
    {
      id: 'category',
      header: 'Category',
      value: (row: BalanceSheetExportRow) => row.category,
    },
    {
      id: 'account-code',
      header: 'Account code',
      value: (row: BalanceSheetExportRow) => row.accountCode,
    },
    {
      id: 'account-name',
      header: 'Account name',
      value: (row: BalanceSheetExportRow) => row.accountName,
    },
    {
      id: 'amount',
      header: 'Amount',
      value: (row: BalanceSheetExportRow) => row.amount,
    },
  ];

  // ---------------------------------------------------------------------------
  // Balance Sheet Line Columns
  // ---------------------------------------------------------------------------

  const lineColumns: readonly AccountingReportTableColumn<AdminAccountingBalanceSheetLine>[] = [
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
        title="Balance Sheet"
        description="Review assets, liabilities, and equity as of the selected reporting date."
      />

      <AccountingReportFilters
        reportType="BALANCE_SHEET"
        filters={filters}
        accounts={accounts}
        periods={periods}
        isLoadingAccounts={isLoadingAccounts}
        isLoadingPeriods={isLoadingPeriods}
        onChange={onFiltersChange}
        onReset={onFiltersReset}
      />

      {!isQueryValid && (
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-4 text-sm text-[var(--foreground-secondary)]">
          Select a reporting date to generate the Balance Sheet.
        </div>
      )}

      {isQueryValid && isLoading && (
        <AccountingLoadingState
          rows={5}
          label="Loading balance sheet"
        />
      )}

      {isQueryValid && isError && (
        <AccountingErrorState
          title="Unable to load Balance Sheet"
          description={
            error instanceof Error
              ? error.message
              : 'The Balance Sheet could not be retrieved.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void refetch();
            },
          }}
        />
      )}

      {isQueryValid && report && !isError && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--foreground-secondary)]">
              {isFetching
                ? 'Refreshing report...'
                : `Reporting date: ${report.asOf}`}
            </p>

            <AccountingReportExport
              filename="balance-sheet"
              title="Balance Sheet"
              columns={exportColumns}
              rows={exportRows}
              disabled={isFetching}
            />
          </div>

          <BalanceSheetSummary
            report={report}
            currency={filters.currency ?? 'KES'}
          />

          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Assets
            </h3>

            <AccountingReportTable
              columns={lineColumns}
              rows={report.assets}
              getRowKey={(row) => row.accountCode}
              emptyTitle="No asset entries"
              emptyDescription="No asset accounts were returned for this reporting date."
              minWidth="600px"
              ariaLabel="Balance sheet assets"
            />
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Liabilities
            </h3>

            <AccountingReportTable
              columns={lineColumns}
              rows={report.liabilities}
              getRowKey={(row) => row.accountCode}
              emptyTitle="No liability entries"
              emptyDescription="No liability accounts were returned for this reporting date."
              minWidth="600px"
              ariaLabel="Balance sheet liabilities"
            />
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Equity
            </h3>

            <AccountingReportTable
              columns={lineColumns}
              rows={report.equity}
              getRowKey={(row) => row.accountCode}
              emptyTitle="No equity entries"
              emptyDescription="No equity accounts were returned for this reporting date."
              minWidth="600px"
              ariaLabel="Balance sheet equity"
            />
          </section>
        </>
      )}
    </section>
  );
}

export default BalanceSheetReport;
