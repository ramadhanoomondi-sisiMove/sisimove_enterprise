
'use client';

// =============================================================================
// React
// =============================================================================

import { useState } from 'react';

// =============================================================================
// Accounting Models
// =============================================================================

import type {
  AdminAccountingReportQuery,
  AdminAccountingReportType,
} from '@/features/admin/finance/accounting/models/admin-accounting-reports.model';

// =============================================================================
// Accounting Hooks
// =============================================================================

import {
  useAdminAccountingAccounts,
  useAdminAccountingPeriods,
} from '@/features/admin/finance/accounting/hooks';

// =============================================================================
// Reports Directory
// =============================================================================

import {
  AccountingReportsDirectory,
} from '@/components/admin/finance/accounting/reports/AccountingReportsDirectory';

// =============================================================================
// Individual Reports
// =============================================================================

import {
  TrialBalanceReport,
} from '@/components/admin/finance/accounting/reports/trial-balance/TrialBalanceReport';

import {
  GeneralLedgerReport,
} from '@/components/admin/finance/accounting/reports/general-ledger/GeneralLedgerReport';

import {
  IncomeStatementReport,
} from '@/components/admin/finance/accounting/reports/income-statement/IncomeStatementReport';

import {
  BalanceSheetReport,
} from '@/components/admin/finance/accounting/reports/balance-sheet/BalanceSheetReport';

import {
  JournalRegisterReport,
} from '@/components/admin/finance/accounting/reports/journal-register/JournalRegisterReport';

// =============================================================================
// Component
// =============================================================================

export default function AccountingReportsPage() {
  // ---------------------------------------------------------------------------
  // Report Selection
  // ---------------------------------------------------------------------------

  const [selectedReport, setSelectedReport] =
    useState<AdminAccountingReportType | undefined>();

  // ---------------------------------------------------------------------------
  // Report Filters
  // ---------------------------------------------------------------------------

  const [filters, setFilters] = useState<AdminAccountingReportQuery>({
    reportType: 'TRIAL_BALANCE',
  });

  // ---------------------------------------------------------------------------
  // Shared Accounting Collections
  // ---------------------------------------------------------------------------

  const {
    accounts,
    isLoading: isLoadingAccounts,
  } = useAdminAccountingAccounts();

  const {
    periods,
    isLoading: isLoadingPeriods,
  } = useAdminAccountingPeriods();

  // ---------------------------------------------------------------------------
  // Report Selection Handlers
  // ---------------------------------------------------------------------------

  function handleReportSelect(
    reportType: AdminAccountingReportType,
  ) {
    setSelectedReport(reportType);

    setFilters({
      reportType,
    });
  }

  function handleBackToDirectory() {
    setSelectedReport(undefined);
  }

  // ---------------------------------------------------------------------------
  // Filter Handlers
  // ---------------------------------------------------------------------------

  function handleFiltersChange(
    updates: Partial<AdminAccountingReportQuery>,
  ) {
    setFilters((current) => ({
      ...current,
      ...updates,
      reportType: selectedReport ?? current.reportType,
    }));
  }

  function handleFiltersReset() {
    if (!selectedReport) {
      return;
    }

    setFilters({
      reportType: selectedReport,
    });
  }

  // ---------------------------------------------------------------------------
  // Shared Report Props
  // ---------------------------------------------------------------------------

  const reportProps = {
    filters,
    accounts,
    periods,
    isLoadingAccounts,
    isLoadingPeriods,
    onFiltersChange: handleFiltersChange,
    onFiltersReset: handleFiltersReset,
  };

  // ---------------------------------------------------------------------------
  // Selected Report
  // ---------------------------------------------------------------------------

  function renderSelectedReport() {
    switch (selectedReport) {
      case 'TRIAL_BALANCE':
        return (
          <TrialBalanceReport {...reportProps} />
        );

      case 'GENERAL_LEDGER':
        return (
          <GeneralLedgerReport {...reportProps} />
        );

      case 'INCOME_STATEMENT':
        return (
          <IncomeStatementReport {...reportProps} />
        );

      case 'BALANCE_SHEET':
        return (
          <BalanceSheetReport {...reportProps} />
        );

      case 'JOURNAL_REGISTER':
        return (
          <JournalRegisterReport {...reportProps} />
        );

      default:
        return null;
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <main
      aria-label="Accounting reports"
      className="space-y-6"
    >
      {!selectedReport ? (
        <AccountingReportsDirectory
          onSelect={handleReportSelect}
        />
      ) : (
        <div className="space-y-6">
          {/* Report Directory Navigation */}

          <button
            type="button"
            onClick={handleBackToDirectory}
            className={[
              'inline-flex items-center gap-2',
              'rounded-[var(--radius-sm)]',
              'text-sm font-medium',
              'text-[var(--foreground-secondary)]',
              'transition-colors',
              'hover:text-[var(--foreground)]',
              'focus-visible:outline-none',
              'focus-visible:ring-2',
              'focus-visible:ring-[var(--brand)]',
              'focus-visible:ring-offset-2',
            ].join(' ')}
          >
            <span aria-hidden="true">
              ←
            </span>

            Back to reports
          </button>

          {/* Selected Report */}

          {renderSelectedReport()}
        </div>
      )}
    </main>
  );
}
