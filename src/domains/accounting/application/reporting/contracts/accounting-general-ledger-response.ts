import type { AccountingReportLedgerRow } from '../read-models/accounting-report-ledger-row';

// =============================================================================
// Account
// =============================================================================

export interface AccountingGeneralLedgerAccount {
  readonly accountPublicId: string;
  readonly accountCode: string;
  readonly accountName: string;
  readonly accountType:
    'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
}

// =============================================================================
// Balance
// =============================================================================

export interface AccountingGeneralLedgerBalance {
  readonly debitBalance: number;
  readonly creditBalance: number;
}

// =============================================================================
// Currency Section
// =============================================================================

export interface AccountingGeneralLedgerCurrencySection {
  /**
   * Currency of all balances and transactions in this section.
   * Different currencies must never be combined.
   */
  readonly currency: string;

  /**
   * Account balance immediately before the report's entryDateFrom.
   * Zero when entryDateFrom is not supplied.
   */
  readonly openingBalance: AccountingGeneralLedgerBalance;

  /**
   * Total debit activity within the requested reporting period.
   */
  readonly totalDebits: number;

  /**
   * Total credit activity within the requested reporting period.
   */
  readonly totalCredits: number;

  /**
   * Ledger transactions ordered by entry date and stable identity.
   */
  readonly transactions: readonly AccountingReportLedgerRow[];

  /**
   * Account balance after applying the report-period transactions.
   */
  readonly closingBalance: AccountingGeneralLedgerBalance;
}

// =============================================================================
// Report
// =============================================================================

export interface AccountingGeneralLedgerReport {
  readonly account: AccountingGeneralLedgerAccount;

  readonly entryDateFrom?: Date | undefined;
  readonly entryDateTo?: Date | undefined;

  readonly generatedAt: Date;

  /**
   * Separate ledger sections for each reported currency.
   */
  readonly currencies: readonly AccountingGeneralLedgerCurrencySection[];
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingGeneralLedgerReport;
