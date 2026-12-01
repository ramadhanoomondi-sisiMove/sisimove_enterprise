/**
 * -----------------------------------------------------------------------------
 * Accounting General Ledger — Response Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps the Accounting General Ledger application response into its REST
 * response representation.
 *
 * Source:
 * - AccountingGeneralLedgerReport
 *
 * Responsibilities:
 * - preserve account identification and classification;
 * - preserve reporting date boundaries;
 * - preserve currency-separated ledger sections;
 * - preserve opening and closing balances;
 * - preserve debit and credit activity;
 * - preserve ordered ledger transactions;
 * - return defensive copies of mutable dates and collections.
 *
 * Reporting calculations and transaction ordering remain in the application
 * projection layer.
 *
 * No accounting calculations or currency conversions occur here.
 * -----------------------------------------------------------------------------
 */

import type {
  AccountingGeneralLedgerReport,
  AccountingGeneralLedgerAccount,
  AccountingGeneralLedgerBalance,
  AccountingGeneralLedgerCurrencySection,
} from '../../../../application/reporting/contracts/accounting-general-ledger-response';

import type { AccountingReportLedgerRow } from '../../../../application/reporting/read-models/accounting-report-ledger-row';

// =============================================================================
// Mapper
// =============================================================================

export class AccountingGeneralLedgerResponseMapper {
  // ===========================================================================
  // Application Response → REST Response
  // ===========================================================================

  public static toResponse(
    report: AccountingGeneralLedgerReport,
  ): AccountingGeneralLedgerReport {
    if (report === undefined || report === null) {
      throw new Error('Accounting General Ledger report is required.');
    }

    this.ensureValidDate(report.generatedAt, 'generated-at timestamp');

    if (report.entryDateFrom !== undefined) {
      this.ensureValidDate(report.entryDateFrom, 'entry-date start');
    }

    if (report.entryDateTo !== undefined) {
      this.ensureValidDate(report.entryDateTo, 'entry-date end');
    }

    if (
      report.entryDateFrom !== undefined &&
      report.entryDateTo !== undefined &&
      report.entryDateFrom.getTime() > report.entryDateTo.getTime()
    ) {
      throw new Error(
        'Accounting General Ledger entry-date start must not be after its end.',
      );
    }

    return {
      account: this.accountToResponse(report.account),

      ...(report.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(report.entryDateFrom.getTime()) }
        : {}),

      ...(report.entryDateTo !== undefined
        ? { entryDateTo: new Date(report.entryDateTo.getTime()) }
        : {}),

      generatedAt: new Date(report.generatedAt.getTime()),

      currencies: report.currencies.map((section) =>
        this.currencySectionToResponse(section),
      ),
    };
  }

  // ===========================================================================
  // Account
  // ===========================================================================

  private static accountToResponse(
    account: AccountingGeneralLedgerAccount,
  ): AccountingGeneralLedgerAccount {
    if (account === undefined || account === null) {
      throw new Error('Accounting General Ledger account is required.');
    }

    return {
      accountPublicId: account.accountPublicId,
      accountCode: account.accountCode,
      accountName: account.accountName,
      accountType: account.accountType,
    };
  }

  // ===========================================================================
  // Currency Section
  // ===========================================================================

  private static currencySectionToResponse(
    section: AccountingGeneralLedgerCurrencySection,
  ): AccountingGeneralLedgerCurrencySection {
    if (section === undefined || section === null) {
      throw new Error(
        'Accounting General Ledger currency section is required.',
      );
    }

    if (
      typeof section.currency !== 'string' ||
      !/^[A-Za-z]{3}$/.test(section.currency.trim())
    ) {
      throw new Error(
        'Accounting General Ledger currency must be a valid three-letter code.',
      );
    }

    return {
      currency: section.currency,

      openingBalance: this.balanceToResponse(section.openingBalance),

      totalDebits: section.totalDebits,

      totalCredits: section.totalCredits,

      transactions: section.transactions.map((transaction) =>
        this.transactionToResponse(transaction),
      ),

      closingBalance: this.balanceToResponse(section.closingBalance),
    };
  }

  // ===========================================================================
  // Balance
  // ===========================================================================

  private static balanceToResponse(
    balance: AccountingGeneralLedgerBalance,
  ): AccountingGeneralLedgerBalance {
    if (balance === undefined || balance === null) {
      throw new Error('Accounting General Ledger balance is required.');
    }

    return {
      debitBalance: balance.debitBalance,
      creditBalance: balance.creditBalance,
    };
  }

  // ===========================================================================
  // Transaction
  // ===========================================================================

  private static transactionToResponse(
    transaction: AccountingReportLedgerRow,
  ): AccountingReportLedgerRow {
    if (transaction === undefined || transaction === null) {
      throw new Error('Accounting General Ledger transaction is required.');
    }

    this.ensureValidDate(transaction.entryDate, 'transaction entry date');

    return {
      journalPublicId: transaction.journalPublicId,
      journalReference: transaction.journalReference,
      journalEntryPublicId: transaction.journalEntryPublicId,
      journalLinePublicId: transaction.journalLinePublicId,
      entryDate: new Date(transaction.entryDate.getTime()),
      description: transaction.description,
      debitAmount: transaction.debitAmount,
      creditAmount: transaction.creditAmount,
      currency: transaction.currency,
      runningDebitBalance: transaction.runningDebitBalance,
      runningCreditBalance: transaction.runningCreditBalance,
    };
  }

  // ===========================================================================
  // Date Validation
  // ===========================================================================

  private static ensureValidDate(date: Date, description: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error(
        `Accounting General Ledger ${description} must be a valid date.`,
      );
    }
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingGeneralLedgerResponseMapper;
