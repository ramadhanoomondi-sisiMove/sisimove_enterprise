
'use client';

import { useMemo, useState } from 'react';

import {
  AdminAccountingReportsApi,
} from '@/features/admin/finance/accounting/api/admin-accounting-reports.api';

import {
  useAdminAccountingReports,
} from '@/features/admin/finance/accounting/hooks';

import type {
  AdminAccountingTrialBalance,
} from '@/features/admin/finance/accounting/models/admin-accounting-trial-balance.model';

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
} from '../AccountingReportFilters';

import {
  AccountingLoadingState,
  AccountingErrorState,
} from '../../shared';

import {
  TrialBalanceSummary,
} from './TrialBalanceSummary';

import {
  TrialBalanceTable,
} from './TrialBalanceTable';

import {
  AccountingReportExport,
} from '../AccountingReportExport';

export interface TrialBalanceReportProps {
  readonly filters: AdminAccountingReportQuery;
  readonly accounts?: readonly AdminAccountingAccount[];
  readonly periods?: readonly AdminAccountingPeriod[];
  readonly isLoadingAccounts?: boolean;
  readonly isLoadingPeriods?: boolean;
  readonly onFiltersChange: (
    updates: Partial<AdminAccountingReportQuery>,
  ) => void;
  readonly onFiltersReset?: () => void;
  readonly className?: string;
}

export function TrialBalanceReport({
  filters,
  accounts = [],
  periods = [],
  isLoadingAccounts = false,
  isLoadingPeriods = false,
  onFiltersChange,
  onFiltersReset,
  className,
}: TrialBalanceReportProps) {
  const [reportsApi] = useState(
    () => new AdminAccountingReportsApi(),
  );

  const requestQuery = useMemo(() => {
    const params = new URLSearchParams();

    if (filters.asOfDate) {
      params.set('asOfDate', filters.asOfDate);
    }

    if (filters.currency) {
      params.set('currency', filters.currency);
    }

    if (filters.periodPublicId) {
      params.set('periodPublicId', filters.periodPublicId);
    }

    return params;
  }, [
    filters.asOfDate,
    filters.currency,
    filters.periodPublicId,
  ]);

  const isQueryValid = Boolean(filters.asOfDate);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminAccountingReports(
    reportsApi,
    'trial-balance',
    requestQuery,
    isQueryValid,
  );

  const report = data as AdminAccountingTrialBalance | undefined;

  const exportColumns = useMemo(
    () => [
      {
        id: 'account-code',
        header: 'Account code',
        value: (row: AdminAccountingTrialBalance['rows'][number]) =>
          row.accountCode,
      },
      {
        id: 'account-name',
        header: 'Account name',
        value: (row: AdminAccountingTrialBalance['rows'][number]) =>
          row.accountName,
      },
      {
        id: 'account-type',
        header: 'Account type',
        value: (row: AdminAccountingTrialBalance['rows'][number]) =>
          row.accountType,
      },
      {
        id: 'debit',
        header: 'Debit',
        value: (row: AdminAccountingTrialBalance['rows'][number]) =>
          row.debitTotal,
      },
      {
        id: 'credit',
        header: 'Credit',
        value: (row: AdminAccountingTrialBalance['rows'][number]) =>
          row.creditTotal,
      },
      {
        id: 'balance',
        header: 'Balance',
        value: (row: AdminAccountingTrialBalance['rows'][number]) =>
          row.balance,
      },
    ],
    [],
  );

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
        title="Trial Balance"
        description="Review account debit and credit balances as of a selected reporting date."
        breadcrumbs={[
          {
            label: 'Finance',
            href: '/admin/finance',
          },
          {
            label: 'Accounting',
            href: '/admin/finance/accounting',
          },
          {
            label: 'Reports',
            href: '/admin/finance/accounting/reports',
          },
          {
            label: 'Trial Balance',
          },
        ]}
      />

      <AccountingReportFilters
        reportType="TRIAL_BALANCE"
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
          Select a reporting date to generate the Trial Balance.
        </div>
      )}

      {isQueryValid && isLoading && (
        <AccountingLoadingState
          rows={5}
          label="Loading trial balance"
        />
      )}

      {isQueryValid && isError && (
        <AccountingErrorState
          title="Unable to load Trial Balance"
          description={
            error instanceof Error
              ? error.message
              : 'The Trial Balance could not be retrieved.'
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
              filename="trial-balance"
              title="Trial Balance"
              columns={exportColumns}
              rows={report.rows}
              disabled={isFetching}
            />
          </div>

          <TrialBalanceSummary
            report={report}
            currency={filters.currency ?? 'KES'}
          />

          <TrialBalanceTable
            rows={report.rows}
            currency={filters.currency ?? 'KES'}
          />
        </>
      )}
    </section>
  );
}
