import type {
  AccountingTrialBalanceReport,
  AccountingTrialBalanceCurrencySection,
  AccountingTrialBalanceAccountRow,
  AccountingTrialBalanceTotals,
} from '../../../../application/reporting/contracts/accounting-trial-balance-response';

// =============================================================================
// Mapper
// =============================================================================

export class AccountingTrialBalanceResponseMapper {
  // ===========================================================================
  // Application Response → REST Response
  // ===========================================================================

  public static toResponse(
    report: AccountingTrialBalanceReport,
  ): AccountingTrialBalanceReport {
    if (report === undefined || report === null) {
      throw new Error('Accounting Trial Balance report is required.');
    }

    this.ensureValidDate(report.asOfDate, 'as-of date');
    this.ensureValidDate(report.generatedAt, 'generated-at timestamp');

    return {
      asOfDate: new Date(report.asOfDate.getTime()),
      generatedAt: new Date(report.generatedAt.getTime()),
      currencies: report.currencies.map((section) =>
        this.currencySectionToResponse(section),
      ),
    };
  }

  // ===========================================================================
  // Currency Section
  // ===========================================================================

  private static currencySectionToResponse(
    section: AccountingTrialBalanceCurrencySection,
  ): AccountingTrialBalanceCurrencySection {
    if (section === undefined || section === null) {
      throw new Error('Accounting Trial Balance currency section is required.');
    }

    if (
      typeof section.currency !== 'string' ||
      !/^[A-Za-z]{3}$/.test(section.currency.trim())
    ) {
      throw new Error(
        'Accounting Trial Balance currency must be a valid three-letter code.',
      );
    }

    return {
      currency: section.currency,
      accounts: section.accounts.map((account) =>
        this.accountRowToResponse(account),
      ),
      totals: this.totalsToResponse(section.totals),
    };
  }

  // ===========================================================================
  // Account Row
  // ===========================================================================

  private static accountRowToResponse(
    account: AccountingTrialBalanceAccountRow,
  ): AccountingTrialBalanceAccountRow {
    if (account === undefined || account === null) {
      throw new Error('Accounting Trial Balance account row is required.');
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

  // ===========================================================================
  // Currency Totals
  // ===========================================================================

  private static totalsToResponse(
    totals: AccountingTrialBalanceTotals,
  ): AccountingTrialBalanceTotals {
    if (totals === undefined || totals === null) {
      throw new Error('Accounting Trial Balance totals are required.');
    }

    return {
      totalDebits: totals.totalDebits,
      totalCredits: totals.totalCredits,
      totalDebitBalances: totals.totalDebitBalances,
      totalCreditBalances: totals.totalCreditBalances,
      isBalanced: totals.isBalanced,
    };
  }

  // ===========================================================================
  // Date Validation
  // ===========================================================================

  private static ensureValidDate(date: Date, description: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error(
        `Accounting Trial Balance ${description} must be a valid date.`,
      );
    }
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingTrialBalanceResponseMapper;
