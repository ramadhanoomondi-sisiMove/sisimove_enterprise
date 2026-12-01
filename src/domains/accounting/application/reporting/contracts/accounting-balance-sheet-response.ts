import type { AccountingReportAccountRow } from '../read-models/accounting-report-account-row';

// =============================================================================
// Currency Section Totals
// =============================================================================

export interface AccountingBalanceSheetTotals {
  readonly totalAssets: number;
  readonly totalLiabilities: number;
  readonly totalEquity: number;

  /**
   * Assets - (Liabilities + Equity).
   * A correctly balanced balance sheet has a value of zero.
   */
  readonly difference: number;

  readonly isBalanced: boolean;
}

// =============================================================================
// Currency Section
// =============================================================================

export interface AccountingBalanceSheetCurrencySection {
  /**
   * Currency of all accounts and totals in this section.
   * Different currencies must never be combined.
   */
  readonly currency: string;

  /**
   * Asset accounts and their debit-normal balances.
   */
  readonly assetAccounts: readonly AccountingReportAccountRow[];

  /**
   * Liability accounts and their credit-normal balances.
   */
  readonly liabilityAccounts: readonly AccountingReportAccountRow[];

  /**
   * Equity accounts and their credit-normal balances.
   */
  readonly equityAccounts: readonly AccountingReportAccountRow[];

  readonly totals: AccountingBalanceSheetTotals;
}

// =============================================================================
// Report
// =============================================================================

export interface AccountingBalanceSheetReport {
  /**
   * Date on which the balance sheet position is reported.
   */
  readonly asOfDate: Date;

  readonly generatedAt: Date;

  /**
   * Separate balance sheet sections for each reported currency.
   */
  readonly currencies: readonly AccountingBalanceSheetCurrencySection[];
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingBalanceSheetReport;
