/**
 * -----------------------------------------------------------------------------
 * Accounting Income Statement — Response Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps the Accounting Income Statement application response into its REST
 * response representation.
 *
 * Responsibilities:
 * - preserve reporting date boundaries;
 * - preserve currency-separated income statement sections;
 * - preserve revenue and expense account rows;
 * - preserve reported revenue, expense and net income totals;
 * - return defensive copies of mutable dates and collections.
 *
 * Reporting calculations and account classification remain in the application
 * projection layer.
 *
 * No accounting calculations or currency conversions occur here.
 * -----------------------------------------------------------------------------
 */

import type {
  AccountingIncomeStatementReport,
  AccountingIncomeStatementCurrencySection,
} from '../../../../application/reporting/contracts/accounting-income-statement-response';

import type { AccountingReportAccountRow } from '../../../../application/reporting/read-models/accounting-report-account-row';

export class AccountingIncomeStatementResponseMapper {
  /**
   * Maps an application Income Statement report into its REST representation.
   */
  public static toResponse(
    report: AccountingIncomeStatementReport,
  ): AccountingIncomeStatementReport {
    if (report === undefined || report === null) {
      throw new Error('Accounting Income Statement report is required.');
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
        'Accounting Income Statement entry-date start must not be after its end.',
      );
    }

    return {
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

  /**
   * Maps one currency section without combining or recalculating its values.
   */
  private static currencySectionToResponse(
    section: AccountingIncomeStatementCurrencySection,
  ): AccountingIncomeStatementCurrencySection {
    if (section === undefined || section === null) {
      throw new Error(
        'Accounting Income Statement currency section is required.',
      );
    }

    if (
      typeof section.currency !== 'string' ||
      !/^[A-Za-z]{3}$/.test(section.currency.trim())
    ) {
      throw new Error(
        'Accounting Income Statement currency must be a valid three-letter code.',
      );
    }

    return {
      currency: section.currency,
      revenueAccounts: section.revenueAccounts.map((account) =>
        this.accountToResponse(account),
      ),
      expenseAccounts: section.expenseAccounts.map((account) =>
        this.accountToResponse(account),
      ),
      totalRevenue: section.totalRevenue,
      totalExpenses: section.totalExpenses,
      netIncome: section.netIncome,
    };
  }

  /**
   * Maps an account row while preserving its reported balances.
   */
  private static accountToResponse(
    account: AccountingReportAccountRow,
  ): AccountingReportAccountRow {
    if (account === undefined || account === null) {
      throw new Error('Accounting Income Statement account row is required.');
    }

    return {
      accountPublicId: account.accountPublicId,
      accountCode: account.accountCode,
      accountName: account.accountName,
      accountType: account.accountType,
      totalDebits: account.totalDebits,
      totalCredits: account.totalCredits,
      debitBalance: account.debitBalance,
      creditBalance: account.creditBalance,
    };
  }

  /**
   * Ensures a supplied date is a valid JavaScript Date.
   */
  private static ensureValidDate(date: Date, description: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error(
        `Accounting Income Statement ${description} must be a valid date.`,
      );
    }
  }
}

export default AccountingIncomeStatementResponseMapper;
