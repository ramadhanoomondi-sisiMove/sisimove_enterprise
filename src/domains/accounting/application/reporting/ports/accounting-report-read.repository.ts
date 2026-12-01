// -----------------------------------------------------------------------------
// Accounting — Report Read Repository
// -----------------------------------------------------------------------------
//
// Application port defining read access for Accounting reporting.
//
// Supported reports:
// - Trial Balance;
// - General Ledger;
// - Journal Register;
// - Income Statement;
// - Balance Sheet.
//
// Architecture:
// - application defines this repository abstraction;
// - infrastructure provides the concrete persistence implementation;
// - reporting projection and calculation remain in the application layer;
// - reporting reads remain separate from aggregate repositories;
// - infrastructure details are hidden behind this port.
//
// The repository is read-only.
//
// It does NOT:
// - mutate accounting records;
// - create or update aggregates;
// - post or reverse journals;
// - enforce domain invariants;
// - expose Prisma implementations;
// - combine monetary activity across currencies.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Application — Reporting Queries
// -----------------------------------------------------------------------------

import type {
  AccountingTrialBalanceQuery,
  AccountingGeneralLedgerQuery,
  AccountingJournalRegisterQuery,
  AccountingIncomeStatementQuery,
  AccountingBalanceSheetQuery,
} from '../contracts/accounting-report-queries';

// -----------------------------------------------------------------------------
// Application — Reporting Responses
// -----------------------------------------------------------------------------

import type { AccountingTrialBalanceReport } from '../contracts/accounting-trial-balance-response';

import type { AccountingGeneralLedgerReport } from '../contracts/accounting-general-ledger-response';

import type { AccountingJournalRegisterReport } from '../contracts/accounting-journal-register-response';

import type { AccountingIncomeStatementReport } from '../contracts/accounting-income-statement-response';

import type { AccountingBalanceSheetReport } from '../contracts/accounting-balance-sheet-response';

// =============================================================================
// Accounting Report Read Repository
// =============================================================================

export interface AccountingReportReadRepository {
  /**
   * Retrieves the Trial Balance for the requested reporting criteria.
   *
   * Reporting semantics:
   * - uses AccountingJournalEntry.entryDate as the reporting date basis;
   * - includes only journal activity eligible at the requested as-of date;
   * - excludes draft journals;
   * - applies period membership as an additional filter when supplied;
   * - preserves separate currency sections when no currency is specified;
   * - includes all active accounts, including zero-balance accounts.
   *
   * The returned report contains actual debit and credit balances.
   *
   * This operation is read-only.
   */
  getTrialBalance(
    query: AccountingTrialBalanceQuery,
  ): Promise<AccountingTrialBalanceReport>;

  /**
   * Retrieves the General Ledger for a specific Accounting Account.
   *
   * Reporting semantics:
   * - identifies the account through its public identity;
   * - uses AccountingJournalEntry.entryDate for date filtering;
   * - applies optional currency and period filters;
   * - preserves separate currency sections when currency is omitted;
   * - returns chronological account activity;
   * - includes opening and closing balances for each currency.
   *
   * This operation is read-only.
   */
  getGeneralLedger(
    query: AccountingGeneralLedgerQuery,
  ): Promise<AccountingGeneralLedgerReport>;

  /**
   * Retrieves the Accounting Journal Register.
   *
   * Reporting semantics:
   * - uses AccountingJournalEntry.entryDate for date filtering;
   * - applies optional currency and period filters;
   * - preserves separate currencies;
   * - applies pagination to the journal register results.
   *
   * This operation is read-only.
   */
  getJournalRegister(
    query: AccountingJournalRegisterQuery,
  ): Promise<AccountingJournalRegisterReport>;

  /**
   * Retrieves the Income Statement.
   *
   * Reporting semantics:
   * - reports revenue and expense activity within the requested date range;
   * - uses AccountingJournalEntry.entryDate for date filtering;
   * - applies optional currency and period filters;
   * - preserves separate currency sections;
   * - does not combine monetary values across currencies.
   *
   * This operation is read-only.
   */
  getIncomeStatement(
    query: AccountingIncomeStatementQuery,
  ): Promise<AccountingIncomeStatementReport>;

  /**
   * Retrieves the Balance Sheet.
   *
   * Reporting semantics:
   * - reports account balances as of the requested cutoff date;
   * - uses AccountingJournalEntry.entryDate as the reporting date basis;
   * - applies optional currency and period filters;
   * - preserves separate currency sections;
   * - includes the applicable account balances at the reporting cutoff;
   * - applies historical reversal eligibility at the cutoff date.
   *
   * This operation is read-only.
   */
  getBalanceSheet(
    query: AccountingBalanceSheetQuery,
  ): Promise<AccountingBalanceSheetReport>;
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingReportReadRepository;
