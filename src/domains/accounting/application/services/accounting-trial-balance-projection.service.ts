// -----------------------------------------------------------------------------
// Accounting Trial Balance Projection Service
// -----------------------------------------------------------------------------
//
// Pure application service for constructing the Accounting Trial Balance.
//
// Responsibilities:
// - project active Accounting Accounts into Trial Balance rows;
// - associate journal activity with the corresponding account;
// - calculate actual debit and credit balances;
// - preserve separate currency sections;
// - include zero-balance active accounts;
// - calculate currency-section totals;
// - produce the Trial Balance response contract.
//
// Architecture:
// - consumes rehydrated Accounting Account aggregates;
// - consumes pre-aggregated journal activity;
// - delegates monetary calculations to AccountingReportCalculationService;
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
  AccountingTrialBalanceAccountRow,
  AccountingTrialBalanceCurrencySection,
  AccountingTrialBalanceReport,
} from '../reporting/contracts/accounting-trial-balance-response';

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

export interface AccountingTrialBalanceAccountActivity {
  readonly accountId: string;
  readonly currency: string;
  readonly debit: number;
  readonly credit: number;
}

export interface AccountingTrialBalanceProjectionInput {
  readonly accounts: readonly AccountingAccountAggregate[];
  readonly activity: readonly AccountingTrialBalanceAccountActivity[];
  readonly currency?: string;
  readonly asOfDate: Date;
  readonly generatedAt: Date;
}

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class AccountingTrialBalanceProjectionService {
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
    input: AccountingTrialBalanceProjectionInput,
  ): AccountingTrialBalanceReport {
    this.ensureInput(input);

    const activeAccounts = input.accounts
      .filter((account) => account.isActive())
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

    const currencySections: AccountingTrialBalanceCurrencySection[] =
      currencies.map((currency) => {
        const accounts = activeAccounts.map((account) => {
          const activityKey = this.createActivityKey(
            account.id.value,
            currency,
          );

          const totals = accountActivity.get(activityKey) ?? {
            debit: 0,
            credit: 0,
          };

          return this.projectAccount(account, totals);
        });

        return {
          currency,
          accounts,
          totals: this.calculateSectionTotals(accounts),
        };
      });

    return {
      asOfDate: new Date(input.asOfDate.getTime()),
      generatedAt: new Date(input.generatedAt.getTime()),
      currencies: currencySections,
    };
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
        'Accounting Trial Balance activity contains an invalid grouping key.',
      );
    }

    return key.slice(separatorIndex + 1);
  }

  // ---------------------------------------------------------------------------
  // Account Projection
  // ---------------------------------------------------------------------------

  private projectAccount(
    account: AccountingAccountAggregate,
    activity: AccountingReportDebitCredit,
  ): AccountingTrialBalanceAccountRow {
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
  // Section Totals
  // ---------------------------------------------------------------------------

  private calculateSectionTotals(
    accounts: readonly AccountingTrialBalanceAccountRow[],
  ): AccountingTrialBalanceCurrencySection['totals'] {
    return this.calculationService.calculateTrialBalanceTotals(
      accounts.map((account) => ({
        debit: account.totalDebits,
        credit: account.totalCredits,
      })),
    );
  }

  // ---------------------------------------------------------------------------
  // Activity Grouping
  // ---------------------------------------------------------------------------

  private groupActivity(
    activity: readonly AccountingTrialBalanceAccountActivity[],
  ): Map<string, AccountingReportDebitCredit> {
    const grouped = new Map<string, AccountingReportDebitCredit>();

    for (const item of activity) {
      this.ensureActivity(item);

      const currency = this.normalizeCurrency(item.currency);
      const key = this.createActivityKey(item.accountId, currency);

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

  // ---------------------------------------------------------------------------
  // Activity Key
  // ---------------------------------------------------------------------------

  private createActivityKey(accountId: string, currency: string): string {
    return `${accountId}:${currency}`;
  }

  // ---------------------------------------------------------------------------
  // Currency Normalization
  // ---------------------------------------------------------------------------

  private normalizeCurrency(currency: string): string {
    const normalized = currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(normalized)) {
      throw new Error(
        'Accounting Trial Balance currency must be a valid three-letter code.',
      );
    }

    return normalized;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private ensureInput(input: AccountingTrialBalanceProjectionInput): void {
    if (input === undefined || input === null) {
      throw new Error('Accounting Trial Balance projection input is required.');
    }

    if (!Array.isArray(input.accounts)) {
      throw new Error('Accounting Trial Balance accounts must be an array.');
    }

    if (!Array.isArray(input.activity)) {
      throw new Error('Accounting Trial Balance activity must be an array.');
    }

    if (
      input.currency !== undefined &&
      (typeof input.currency !== 'string' || input.currency.trim().length === 0)
    ) {
      throw new Error(
        'Accounting Trial Balance currency must be a non-empty string when supplied.',
      );
    }

    if (input.currency !== undefined) {
      this.normalizeCurrency(input.currency);
    }

    this.ensureValidDate(input.asOfDate, 'as-of date');
    this.ensureValidDate(input.generatedAt, 'generation date');
  }

  private ensureActivity(
    activity: AccountingTrialBalanceAccountActivity,
  ): void {
    if (
      activity === undefined ||
      activity === null ||
      typeof activity.accountId !== 'string' ||
      activity.accountId.trim().length === 0 ||
      typeof activity.currency !== 'string'
    ) {
      throw new Error(
        'Accounting Trial Balance activity contains invalid account or currency data.',
      );
    }

    this.normalizeCurrency(activity.currency);
  }

  private ensureValidDate(date: Date, description: string): void {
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

export default AccountingTrialBalanceProjectionService;
