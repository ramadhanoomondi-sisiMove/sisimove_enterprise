// -----------------------------------------------------------------------------
// Accounting — Balance Sheet Response Mapper
// -----------------------------------------------------------------------------
//
// Maps the application Balance Sheet report into its REST response shape.
//
// Responsibilities:
// - validate report dates and currency sections;
// - map asset, liability and equity account rows;
// - preserve calculated section totals;
// - preserve the balance difference and balanced status;
// - create defensive copies of Date values.
//
// Architecture:
// - belongs to the REST presentation layer;
// - depends only on application reporting contracts and read models;
// - does not access repositories or infrastructure;
// - does not calculate balances or statement totals;
// - does not convert currencies;
// - does not reorder account rows;
// - does not mutate the application report.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Accounting — Reporting Contracts
// -----------------------------------------------------------------------------

import type {
  AccountingBalanceSheetCurrencySection,
  AccountingBalanceSheetReport,
  AccountingBalanceSheetTotals,
} from '../../../../application/reporting/contracts/accounting-balance-sheet-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Read Models
// -----------------------------------------------------------------------------

import type { AccountingReportAccountRow } from '../../../../application/reporting/read-models/accounting-report-account-row';

// =============================================================================
// Response Types
// =============================================================================

export interface AccountingBalanceSheetResponse {
  readonly asOfDate: Date;
  readonly generatedAt: Date;
  readonly currencies: readonly AccountingBalanceSheetCurrencySection[];
}

// =============================================================================
// Mapper
// =============================================================================

export class AccountingBalanceSheetResponseMapper {
  // ---------------------------------------------------------------------------
  // Public Mapping
  // ---------------------------------------------------------------------------

  public static toResponse(
    report: AccountingBalanceSheetReport,
  ): AccountingBalanceSheetResponse {
    this.validateReport(report);

    return {
      asOfDate: this.copyDate(report.asOfDate, 'asOfDate'),
      generatedAt: this.copyDate(report.generatedAt, 'generatedAt'),
      currencies: report.currencies.map((section) =>
        this.mapCurrencySection(section),
      ),
    };
  }

  // ---------------------------------------------------------------------------
  // Report Validation
  // ---------------------------------------------------------------------------

  private static validateReport(report: AccountingBalanceSheetReport): void {
    if (!report || typeof report !== 'object') {
      throw new Error(
        'Invalid Balance Sheet report: report must be an object.',
      );
    }

    this.validateDate(report.asOfDate, 'asOfDate');
    this.validateDate(report.generatedAt, 'generatedAt');

    if (!Array.isArray(report.currencies)) {
      throw new Error(
        'Invalid Balance Sheet report: currencies must be an array.',
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Currency Section Mapping
  // ---------------------------------------------------------------------------

  private static mapCurrencySection(
    section: AccountingBalanceSheetCurrencySection,
  ): AccountingBalanceSheetCurrencySection {
    this.validateCurrency(section.currency);

    return {
      currency: section.currency,
      assetAccounts: this.mapAccountRows(section.assetAccounts),
      liabilityAccounts: this.mapAccountRows(section.liabilityAccounts),
      equityAccounts: this.mapAccountRows(section.equityAccounts),
      totals: this.mapTotals(section.totals),
    };
  }

  // ---------------------------------------------------------------------------
  // Account Row Mapping
  // ---------------------------------------------------------------------------

  private static mapAccountRows(
    rows: readonly AccountingReportAccountRow[],
  ): readonly AccountingReportAccountRow[] {
    return rows.map((row): AccountingReportAccountRow => ({
      accountPublicId: row.accountPublicId,
      accountCode: row.accountCode,
      accountName: row.accountName,
      accountType: row.accountType,
      totalDebits: row.totalDebits,
      totalCredits: row.totalCredits,
      debitBalance: row.debitBalance,
      creditBalance: row.creditBalance,
    }));
  }

  // ---------------------------------------------------------------------------
  // Currency Section Totals Mapping
  // ---------------------------------------------------------------------------

  private static mapTotals(
    totals: AccountingBalanceSheetTotals,
  ): AccountingBalanceSheetTotals {
    if (!totals || typeof totals !== 'object') {
      throw new Error(
        'Invalid Balance Sheet report: currency section totals are required.',
      );
    }

    return {
      totalAssets: totals.totalAssets,
      totalLiabilities: totals.totalLiabilities,
      totalEquity: totals.totalEquity,
      difference: totals.difference,
      isBalanced: totals.isBalanced,
    };
  }

  // ---------------------------------------------------------------------------
  // Currency Validation
  // ---------------------------------------------------------------------------

  private static validateCurrency(currency: string): void {
    if (typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency)) {
      throw new Error(
        'Invalid Balance Sheet report: currency must be a three-letter uppercase currency code.',
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Date Validation
  // ---------------------------------------------------------------------------

  private static validateDate(value: Date, fieldName: string): void {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new Error(
        `Invalid Balance Sheet report: ${fieldName} must be a valid Date.`,
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Defensive Date Copy
  // ---------------------------------------------------------------------------

  private static copyDate(value: Date, fieldName: string): Date {
    this.validateDate(value, fieldName);

    return new Date(value.getTime());
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingBalanceSheetResponseMapper;
