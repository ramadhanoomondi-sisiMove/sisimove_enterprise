import type { AccountingReportAccountRow } from '../read-models/accounting-report-account-row';

// =============================================================================
// Currency Section
// =============================================================================

export interface AccountingIncomeStatementCurrencySection {
  /**
   * Currency of all accounts and totals in this section.
   * Different currencies must never be combined.
   */
  readonly currency: string;

  /**
   * Revenue accounts included in the reporting period.
   */
  readonly revenueAccounts: readonly AccountingReportAccountRow[];

  /**
   * Expense accounts included in the reporting period.
   */
  readonly expenseAccounts: readonly AccountingReportAccountRow[];

  /**
   * Total revenue for this currency and reporting period.
   */
  readonly totalRevenue: number;

  /**
   * Total expenses for this currency and reporting period.
   */
  readonly totalExpenses: number;

  /**
   * Net income = total revenue - total expenses.
   * A negative value represents a net loss.
   */
  readonly netIncome: number;
}

// =============================================================================
// Report
// =============================================================================

export interface AccountingIncomeStatementReport {
  readonly entryDateFrom?: Date | undefined;
  readonly entryDateTo?: Date | undefined;

  readonly generatedAt: Date;

  /**
   * Separate income statement sections for each reported currency.
   */
  readonly currencies: readonly AccountingIncomeStatementCurrencySection[];
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingIncomeStatementReport;
