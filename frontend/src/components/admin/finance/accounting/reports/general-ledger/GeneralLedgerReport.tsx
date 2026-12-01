
'use client';

import { useMemo, useState } from 'react';

import {
  AdminAccountingReportsApi,
} from '@/features/admin/finance/accounting/api/admin-accounting-reports.api';

import {
  useAdminAccountingReports,
} from '@/features/admin/finance/accounting/hooks';

import type {
  AdminAccountingGeneralLedger,
  AdminAccountingGeneralLedgerRow,
} from '@/features/admin/finance/accounting/models/admin-accounting-general-ledger.model';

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
  AccountingLoadingState,
  AccountingErrorState,
} from '../../shared';

import {
  GeneralLedgerAccountSummary,
} from './GeneralLedgerAccountSummary';

import {
  GeneralLedgerTable,
} from './GeneralLedgerTable';

export interface GeneralLedgerReportProps {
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

export function GeneralLedgerReport({
  filters,
  accounts = [],
  periods = [],
  isLoadingAccounts = false,
  isLoadingPeriods = false,
  onFiltersChange,
  onFiltersReset,
  className,
}: GeneralLedgerReportProps) {
  const [reportsApi] = useState(
    () => new AdminAccountingReportsApi(),
  );

  // ---------------------------------------------------------------------------
  // Request Query
  // ---------------------------------------------------------------------------

  const requestQuery = new URLSearchParams();

  if (filters.accountPublicId) {
    requestQuery.set(
      'accountPublicId',
      filters.accountPublicId,
    );
  }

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

  const isQueryValid = Boolean(filters.accountPublicId);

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
    'general-ledger',
    requestQuery,
    isQueryValid,
  );

  const report = data as AdminAccountingGeneralLedger | undefined;

  // ---------------------------------------------------------------------------
  // Export Columns
  // ---------------------------------------------------------------------------

  const exportColumns = useMemo(
    () => [
      {
        id: 'entry-date',
        header: 'Entry date',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.entryDate,
      },
      {
        id: 'entry-public-id',
        header: 'Entry reference',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.entryPublicId,
      },
      {
        id: 'journal-public-id',
        header: 'Journal reference',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.journalPublicId,
      },
      {
        id: 'description',
        header: 'Description',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.description ?? '',
      },
      {
        id: 'debit',
        header: 'Debit',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.debit,
      },
      {
        id: 'credit',
        header: 'Credit',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.credit,
      },
      {
        id: 'running-balance',
        header: 'Running balance',
        value: (row: AdminAccountingGeneralLedgerRow) =>
          row.runningBalance,
      },
    ],
    [],
  );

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
        title="General Ledger"
        description="Review the journal entries and running balance of an individual account."
      />

      <AccountingReportFilters
        reportType="GENERAL_LEDGER"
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
          Select an account to generate its General Ledger.
        </div>
      )}

      {isQueryValid && isLoading && (
        <AccountingLoadingState
          rows={5}
          label="Loading general ledger"
        />
      )}

      {isQueryValid && isError && (
        <AccountingErrorState
          title="Unable to load General Ledger"
          description={
            error instanceof Error
              ? error.message
              : 'The General Ledger could not be retrieved.'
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
                : `Account: ${report.accountCode} — ${report.accountName}`}
            </p>

            <AccountingReportExport
              filename="general-ledger"
              title="General Ledger"
              columns={exportColumns}
              rows={report.rows}
              disabled={isFetching}
            />
          </div>

          <GeneralLedgerAccountSummary
            report={report}
            currency={filters.currency ?? 'KES'}
          />

          <GeneralLedgerTable
            rows={report.rows}
            currency={filters.currency ?? 'KES'}
          />
        </>
      )}
    </section>
  );
}
