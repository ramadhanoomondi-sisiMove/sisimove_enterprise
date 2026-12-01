
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Accounting Reports Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch the selected Accounting report on demand.
 * - Use the configured Accounting Reports API.
 * - Maintain report-specific React Query cache keys.
 * - Pass report filters through query parameters.
 *
 * Non-responsibilities:
 * - Construct backend routes.
 * - Execute HTTP requests directly.
 * - Calculate financial statements.
 * - Apply accounting reporting rules.
 *
 * Only the selected report endpoint is called.
 *
 * -----------------------------------------------------------------------------
 */

import { useQuery } from '@tanstack/react-query';

// =============================================================================
// API
// =============================================================================

import type {
  AdminAccountingReportsApi,
} from '../api/admin-accounting-reports.api';

// =============================================================================
// Report Models
// =============================================================================

import type {
  AdminAccountingTrialBalance,
} from '../models/admin-accounting-trial-balance.model';

import type {
  AdminAccountingGeneralLedger,
} from '../models/admin-accounting-general-ledger.model';

import type {
  AdminAccountingIncomeStatement,
} from '../models/admin-accounting-income-statement.model';

import type {
  AdminAccountingBalanceSheet,
} from '../models/admin-accounting-balance-sheet.model';

import type {
  AdminAccountingJournalRegister,
} from '../models/admin-accounting-journal-register.model';

// =============================================================================
// Types
// =============================================================================

export type AdminAccountingReportType =
  | 'trial-balance'
  | 'general-ledger'
  | 'income-statement'
  | 'balance-sheet'
  | 'journal-register';

export type AdminAccountingReport =
  | AdminAccountingTrialBalance
  | AdminAccountingGeneralLedger
  | AdminAccountingIncomeStatement
  | AdminAccountingBalanceSheet
  | AdminAccountingJournalRegister;

// =============================================================================
// Query Keys
// =============================================================================

export const adminAccountingReportKeys = {
  all: ['admin', 'accounting', 'reports'] as const,

  report: (
    type: AdminAccountingReportType,
    query?: URLSearchParams,
  ) => [
    ...adminAccountingReportKeys.all,
    type,
    query?.toString() ?? '',
  ] as const,
};

// =============================================================================
// Hook
// =============================================================================

export function useAdminAccountingReports(
  reportsApi: AdminAccountingReportsApi | undefined,
  reportType: AdminAccountingReportType | undefined,
  query?: URLSearchParams,
  enabled = true,
) {
  const queryString = query?.toString() ?? '';

  const requestQuery = queryString
    ? new URLSearchParams(queryString)
    : undefined;

  return useQuery<AdminAccountingReport>({
    queryKey: reportType
      ? adminAccountingReportKeys.report(reportType, requestQuery)
      : [...adminAccountingReportKeys.all, 'missing-report-type'],

    queryFn: async () => {
      if (!reportsApi || !reportType) {
        throw new Error(
          'Accounting Reports API and report type must be configured.',
        );
      }

      switch (reportType) {
        case 'trial-balance':
          return reportsApi.getTrialBalance(requestQuery);

        case 'general-ledger':
          return reportsApi.getGeneralLedger(requestQuery);

        case 'income-statement':
          return reportsApi.getIncomeStatement(requestQuery);

        case 'balance-sheet':
          return reportsApi.getBalanceSheet(requestQuery);

        case 'journal-register':
          return reportsApi.getJournalRegister(requestQuery);
      }
    },

    enabled:
      enabled &&
      Boolean(reportsApi) &&
      Boolean(reportType),
  });
}
