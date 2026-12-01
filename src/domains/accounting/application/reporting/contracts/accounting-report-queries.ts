// -----------------------------------------------------------------------------
// Accounting — Reporting Query Contracts
// -----------------------------------------------------------------------------
//
// Application-level query criteria for Accounting read-side reports.
//
// These contracts define the filters and parameters required by reporting
// queries.
//
// Reporting principles:
//
// - AccountingJournalEntry.entryDate is the authoritative reporting date.
// - Journal lifecycle timestamps determine whether journal activity is
//   effective at the requested reporting point.
// - Currency filters are optional.
// - Different currencies must never be aggregated together.
// - Accounting Period membership is an additional filter.
// - Period membership does not replace entry-date filtering.
//
// These interfaces do NOT:
//
// - access Prisma;
// - define persistence queries;
// - calculate accounting balances;
// - mutate accounting records.
//
// -----------------------------------------------------------------------------

import type { AccountingReportDateRange } from './accounting-report-date-range';
import type { AccountingReportFilters } from './accounting-report-filters';

// =============================================================================
// Accounting Reporting Queries
// =============================================================================

/**
 * Criteria for retrieving the Accounting Trial Balance.
 *
 * The Trial Balance reports account balances as of an inclusive cutoff date.
 */
export interface AccountingTrialBalanceQuery extends AccountingReportFilters {
  /**
   * Inclusive reporting cutoff date.
   *
   * Reporting activity is evaluated using
   * AccountingJournalEntry.entryDate.
   */
  readonly asOfDate: Date;
}

/**
 * Criteria for retrieving an account's General Ledger.
 *
 * The General Ledger reports journal activity for a specific account
 * within the requested entry-date range.
 */
export interface AccountingGeneralLedgerQuery
  extends AccountingReportDateRange, AccountingReportFilters {
  /**
   * Public identity of the Accounting Account.
   */
  readonly accountPublicId: string;
}

/**
 * Criteria for retrieving the Accounting Journal Register.
 *
 * The Journal Register reports journal activity within the requested
 * entry-date range using pagination.
 */
export interface AccountingJournalRegisterQuery
  extends AccountingReportDateRange, AccountingReportFilters {
  /**
   * One-based page number.
   */
  readonly page: number;

  /**
   * Maximum number of records returned per page.
   */
  readonly pageSize: number;
}

/**
 * Criteria for retrieving the Income Statement.
 *
 * The Income Statement reports revenue and expense activity within
 * the requested entry-date range.
 */
export interface AccountingIncomeStatementQuery
  extends AccountingReportDateRange, AccountingReportFilters {}

/**
 * Criteria for retrieving the Balance Sheet.
 *
 * The Balance Sheet reports account balances as of an inclusive cutoff date.
 */
export interface AccountingBalanceSheetQuery extends AccountingReportFilters {
  /**
   * Inclusive reporting cutoff date.
   *
   * Reporting activity is evaluated using
   * AccountingJournalEntry.entryDate.
   */
  readonly asOfDate: Date;
}
