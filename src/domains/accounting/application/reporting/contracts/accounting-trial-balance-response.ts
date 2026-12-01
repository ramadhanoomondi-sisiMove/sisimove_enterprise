// =============================================================================
// Accounting Trial Balance — Response Contracts
// =============================================================================
//
// Read-only application response contracts for the Accounting Trial Balance.
//
// The report:
// - presents all active Accounting Accounts;
// - includes accounts with no qualifying activity;
// - separates balances by currency;
// - reports cumulative debit and credit movements;
// - presents resulting debit and credit balances.
//
// Amounts remain non-negative integers.
// No currency conversion is performed.
//
// =============================================================================

// -----------------------------------------------------------------------------
// Shared Reporting Read Models
// -----------------------------------------------------------------------------

import type { AccountingReportAccountRow } from '../read-models/accounting-report-account-row';

// =============================================================================
// Account Row
// =============================================================================

/**
 * Trial Balance account row.
 *
 * Reuses the shared Accounting report account read model.
 */
export type AccountingTrialBalanceAccountRow = AccountingReportAccountRow;

// =============================================================================
// Currency Totals
// =============================================================================

export interface AccountingTrialBalanceTotals {
  /**
   * Sum of all account debit movements.
   */
  readonly totalDebits: number;

  /**
   * Sum of all account credit movements.
   */
  readonly totalCredits: number;

  /**
   * Sum of all account debit balances.
   */
  readonly totalDebitBalances: number;

  /**
   * Sum of all account credit balances.
   */
  readonly totalCreditBalances: number;

  /**
   * Whether total debit balances equal total credit balances.
   */
  readonly isBalanced: boolean;
}

// =============================================================================
// Currency Section
// =============================================================================

export interface AccountingTrialBalanceCurrencySection {
  /**
   * Three-letter accounting currency code.
   */
  readonly currency: string;

  /**
   * Account balances for this currency only.
   */
  readonly accounts: readonly AccountingTrialBalanceAccountRow[];

  /**
   * Aggregate totals for this currency only.
   */
  readonly totals: AccountingTrialBalanceTotals;
}

// =============================================================================
// Report
// =============================================================================

export interface AccountingTrialBalanceReport {
  /**
   * Reporting cutoff date.
   *
   * Journal entries are selected using AccountingJournalEntry.entryDate.
   */
  readonly asOfDate: Date;

  /**
   * Timestamp at which the report was generated.
   */
  readonly generatedAt: Date;

  /**
   * Currency-separated Trial Balance sections.
   */
  readonly currencies: readonly AccountingTrialBalanceCurrencySection[];
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingTrialBalanceReport;
