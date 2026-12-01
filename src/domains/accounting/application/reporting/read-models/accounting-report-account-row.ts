/**
 * -----------------------------------------------------------------------------
 * Accounting — Report Account Row
 * -----------------------------------------------------------------------------
 *
 * Read model representing an Accounting Account in a financial report.
 *
 * Used by reports such as:
 *
 * - Trial Balance;
 * - Balance Sheet;
 * - Income Statement.
 *
 * This read model:
 *
 * - identifies the Accounting Account;
 * - exposes its chart-of-accounts classification;
 * - carries debit and credit activity;
 * - carries the resulting account balance.
 *
 * It does NOT:
 *
 * - represent an Accounting Account aggregate;
 * - enforce domain invariants;
 * - access persistence;
 * - calculate account balances.
 *
 * -----------------------------------------------------------------------------
 */

// =============================================================================
// Account Classification
// =============================================================================

export type AccountingReportAccountType =
  'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';

// =============================================================================
// Account Row
// =============================================================================

export interface AccountingReportAccountRow {
  /**
   * Public identity of the Accounting Account.
   */
  readonly accountPublicId: string;

  /**
   * Chart-of-accounts code.
   */
  readonly accountCode: string;

  /**
   * Account display name.
   */
  readonly accountName: string;

  /**
   * Accounting classification.
   */
  readonly accountType: AccountingReportAccountType;

  /**
   * Total debit activity within the report's reporting scope.
   */
  readonly totalDebits: number;

  /**
   * Total credit activity within the report's reporting scope.
   */
  readonly totalCredits: number;

  /**
   * Remaining debit balance.
   *
   * Non-negative integer.
   */
  readonly debitBalance: number;

  /**
   * Remaining credit balance.
   *
   * Non-negative integer.
   */
  readonly creditBalance: number;
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingReportAccountRow;
