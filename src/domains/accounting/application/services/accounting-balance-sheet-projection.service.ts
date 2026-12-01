// -----------------------------------------------------------------------------
// Accounting Balance Sheet Projection Service
// -----------------------------------------------------------------------------
//
// Pure application service for constructing the Accounting Balance Sheet.
//
// Responsibilities:
// - project active Asset, Liability and Equity accounts;
// - associate journal activity with the corresponding account;
// - calculate signed normal account balances;
// - calculate total assets, liabilities and equity;
// - calculate the accounting equation difference;
// - determine whether the balance sheet is balanced;
// - preserve separate currency sections;
// - include zero-activity balance sheet accounts;
// - produce the Balance Sheet response contract.
//
// Architecture:
// - consumes rehydrated Accounting Account aggregates;
// - consumes pre-aggregated journal activity;
// - delegates account-balance calculations to
//   AccountingReportCalculationService;
// - does not access repositories;
// - does not access Prisma;
// - does not retrieve or filter journal data;
// - does not mutate Accounting aggregates.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Accounting Domain
// -----------------------------------------------------------------------------

import type { AccountingAccountAggregate } from '../../domain/aggregates/accounting-account.aggregate';

// -----------------------------------------------------------------------------
// Reporting Contracts
// -----------------------------------------------------------------------------

import type {
  AccountingBalanceSheetCurrencySection,
  AccountingBalanceSheetReport,
  AccountingBalanceSheetTotals,
} from '../reporting/contracts/accounting-balance-sheet-response';

// -----------------------------------------------------------------------------
// Reporting Read Models
// -----------------------------------------------------------------------------

import type { AccountingReportAccountRow } from '../reporting/read-models/accounting-report-account-row';

// -----------------------------------------------------------------------------
// Reporting Calculation
// -----------------------------------------------------------------------------

import {
  AccountingReportCalculationService,
  type AccountingReportDebitCredit,
} from './accounting-report-calculation.service';

// =============================================================================
// Projection Input
// =============================================================================

export interface AccountingBalanceSheetAccountActivity {
  readonly accountId: string;
  readonly currency: string;
  readonly debit: number;
  readonly credit: number;
}

export interface AccountingBalanceSheetProjectionInput {
  readonly accounts: readonly AccountingAccountAggregate[];
  readonly activity: readonly AccountingBalanceSheetAccountActivity[];
  readonly currency?: string;
  readonly asOfDate: Date;
  readonly generatedAt: Date;
}

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class AccountingBalanceSheetProjectionService {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    private readonly calculationService: AccountingReportCalculationService,
  ) {}

  // ---------------------------------------------------------------------------
  // Projection
  // ---------------------------------------------------------------------------

  public project(
    input: AccountingBalanceSheetProjectionInput,
  ): AccountingBalanceSheetReport {
    this.ensureInput(input);

    const accounts = input.accounts
      .filter(
        (account) =>
          account.isActive() &&
          (account.type.value === 'ASSET' ||
            account.type.value === 'LIABILITY' ||
            account.type.value === 'EQUITY'),
      )
      .sort((left, right) => left.code.value.localeCompare(right.code.value));

    const requestedCurrency =
      input.currency !== undefined
        ? this.normalizeCurrency(input.currency)
        : undefined;

    const accountActivity = this.groupActivity(input.activity);

    const currencies = this.resolveCurrencies(
      accountActivity,
      requestedCurrency,
    );

    const currencySections: AccountingBalanceSheetCurrencySection[] =
      currencies.map((currency) =>
        this.projectCurrencySection(accounts, accountActivity, currency),
      );

    return {
      asOfDate: new Date(input.asOfDate.getTime()),
      generatedAt: new Date(input.generatedAt.getTime()),
      currencies: currencySections,
    };
  }

  // ---------------------------------------------------------------------------
  // Currency Section Projection
  // ---------------------------------------------------------------------------

  private projectCurrencySection(
    accounts: readonly AccountingAccountAggregate[],
    activity: ReadonlyMap<string, AccountingReportDebitCredit>,
    currency: string,
  ): AccountingBalanceSheetCurrencySection {
    const assetAccounts: AccountingReportAccountRow[] = [];
    const liabilityAccounts: AccountingReportAccountRow[] = [];
    const equityAccounts: AccountingReportAccountRow[] = [];

    let totalAssets = 0;
    let totalLiabilities = 0;
    let totalEquity = 0;

    for (const account of accounts) {
      const activityKey = this.createActivityKey(account.id.value, currency);

      const accountActivity = activity.get(activityKey) ?? {
        debit: 0,
        credit: 0,
      };

      const accountRow = this.projectAccount(account, accountActivity);

      const normalBalance =
        this.calculationService.calculateSignedNormalBalance(
          account.type,
          accountActivity,
        );

      if (account.type.value === 'ASSET') {
        assetAccounts.push(accountRow);

        totalAssets = this.addSignedAmounts(
          totalAssets,
          normalBalance.signedBalance,
        );

        continue;
      }

      if (account.type.value === 'LIABILITY') {
        liabilityAccounts.push(accountRow);

        totalLiabilities = this.addSignedAmounts(
          totalLiabilities,
          normalBalance.signedBalance,
        );

        continue;
      }

      equityAccounts.push(accountRow);

      totalEquity = this.addSignedAmounts(
        totalEquity,
        normalBalance.signedBalance,
      );
    }

    const totals = this.calculateSectionTotals({
      totalAssets,
      totalLiabilities,
      totalEquity,
    });

    return {
      currency,
      assetAccounts,
      liabilityAccounts,
      equityAccounts,
      totals,
    };
  }

  // ---------------------------------------------------------------------------
  // Account Projection
  // ---------------------------------------------------------------------------

  private projectAccount(
    account: AccountingAccountAggregate,
    activity: AccountingReportDebitCredit,
  ): AccountingReportAccountRow {
    const balance = this.calculationService.calculateBalance(activity);

    return {
      accountPublicId: account.publicId.value,
      accountCode: account.code.value,
      accountName: account.name.value,
      accountType: account.type.value,
      totalDebits: activity.debit,
      totalCredits: activity.credit,
      debitBalance: balance.debitBalance,
      creditBalance: balance.creditBalance,
    };
  }

  // ---------------------------------------------------------------------------
  // Currency Section Totals
  // ---------------------------------------------------------------------------

  private calculateSectionTotals(input: {
    readonly totalAssets: number;
    readonly totalLiabilities: number;
    readonly totalEquity: number;
  }): AccountingBalanceSheetTotals {
    const liabilitiesAndEquity = this.addSignedAmounts(
      input.totalLiabilities,
      input.totalEquity,
    );

    const difference = this.addSignedAmounts(
      input.totalAssets,
      -liabilitiesAndEquity,
    );

    return {
      totalAssets: input.totalAssets,
      totalLiabilities: input.totalLiabilities,
      totalEquity: input.totalEquity,
      difference,
      isBalanced: difference === 0,
    };
  }

  // ---------------------------------------------------------------------------
  // Signed Amount Accumulation
  // ---------------------------------------------------------------------------

  /**
   * Accumulates signed normal balances safely.
   *
   * Signed values are required because abnormal balances must reduce
   * their respective account category rather than increase it.
   */
  private addSignedAmounts(left: number, right: number): number {
    if (!Number.isSafeInteger(left) || !Number.isSafeInteger(right)) {
      throw new Error('Accounting Balance Sheet values must be safe integers.');
    }

    const result = left + right;

    if (!Number.isSafeInteger(result)) {
      throw new Error(
        'Accounting Balance Sheet calculation exceeds the maximum safe integer.',
      );
    }

    return result;
  }

  // ---------------------------------------------------------------------------
  // Currency Resolution
  // ---------------------------------------------------------------------------

  private resolveCurrencies(
    activity: ReadonlyMap<string, AccountingReportDebitCredit>,
    requestedCurrency?: string,
  ): string[] {
    if (requestedCurrency !== undefined) {
      return [requestedCurrency];
    }

    const currencies = new Set<string>();

    for (const key of activity.keys()) {
      currencies.add(this.extractCurrencyFromActivityKey(key));
    }

    return currencies.size > 0
      ? [...currencies].sort((left, right) => left.localeCompare(right))
      : ['KES'];
  }

  private extractCurrencyFromActivityKey(key: string): string {
    const separatorIndex = key.lastIndexOf(':');

    if (separatorIndex < 0) {
      throw new Error(
        'Accounting Balance Sheet activity contains an invalid grouping key.',
      );
    }

    return key.slice(separatorIndex + 1);
  }

  // ---------------------------------------------------------------------------
  // Activity Grouping
  // ---------------------------------------------------------------------------

  private groupActivity(
    activity: readonly AccountingBalanceSheetAccountActivity[],
  ): Map<string, AccountingReportDebitCredit> {
    const grouped = new Map<string, AccountingReportDebitCredit>();

    for (const item of activity) {
      const accountId = item.accountId.trim();
      const currency = this.normalizeCurrency(item.currency);

      if (!accountId) {
        throw new Error(
          'Accounting Balance Sheet activity requires an account identity.',
        );
      }

      this.ensureAmount(item.debit, 'debit');
      this.ensureAmount(item.credit, 'credit');

      const key = this.createActivityKey(accountId, currency);

      const current = grouped.get(key) ?? {
        debit: 0,
        credit: 0,
      };

      grouped.set(
        key,
        this.calculationService.addDebitCredit(
          current,
          item.debit,
          item.credit,
        ),
      );
    }

    return grouped;
  }

  private createActivityKey(accountId: string, currency: string): string {
    return `${accountId}:${currency}`;
  }

  // ---------------------------------------------------------------------------
  // Input Validation
  // ---------------------------------------------------------------------------

  private ensureInput(input: AccountingBalanceSheetProjectionInput): void {
    if (!input || typeof input !== 'object') {
      throw new Error('Accounting Balance Sheet projection input is required.');
    }

    if (!Array.isArray(input.accounts)) {
      throw new Error('Accounting Balance Sheet accounts must be an array.');
    }

    if (!Array.isArray(input.activity)) {
      throw new Error('Accounting Balance Sheet activity must be an array.');
    }

    if (
      !(input.asOfDate instanceof Date) ||
      Number.isNaN(input.asOfDate.getTime())
    ) {
      throw new Error(
        'Accounting Balance Sheet asOfDate must be a valid date.',
      );
    }

    if (
      !(input.generatedAt instanceof Date) ||
      Number.isNaN(input.generatedAt.getTime())
    ) {
      throw new Error(
        'Accounting Balance Sheet generatedAt must be a valid date.',
      );
    }

    if (input.currency !== undefined) {
      this.normalizeCurrency(input.currency);
    }
  }

  private ensureAmount(amount: number, field: string): void {
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new Error(
        `Accounting Balance Sheet ${field} amount must be a non-negative safe integer.`,
      );
    }
  }

  private normalizeCurrency(currency: string): string {
    if (typeof currency !== 'string') {
      throw new Error('Accounting Balance Sheet currency must be a string.');
    }

    const normalized = currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(normalized)) {
      throw new Error(
        'Accounting Balance Sheet currency must be a valid three-letter currency code.',
      );
    }

    return normalized;
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingBalanceSheetProjectionService;
