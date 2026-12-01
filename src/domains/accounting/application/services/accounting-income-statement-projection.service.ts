// -----------------------------------------------------------------------------
// Accounting Income Statement Projection Service
// -----------------------------------------------------------------------------
//
// Pure application service for constructing the Accounting Income Statement.
//
// Responsibilities:
// - project active Revenue and Expense accounts;
// - associate journal activity with the corresponding account;
// - calculate revenue using credits less debits;
// - calculate expenses using debits less credits;
// - calculate net income or net loss;
// - preserve separate currency sections;
// - include zero-activity Revenue and Expense accounts;
// - produce the Income Statement response contract.
//
// Architecture:
// - consumes rehydrated Accounting Account aggregates;
// - consumes pre-aggregated journal activity;
// - delegates debit/credit and account-balance calculations to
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
  AccountingIncomeStatementCurrencySection,
  AccountingIncomeStatementReport,
} from '../reporting/contracts/accounting-income-statement-response';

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

export interface AccountingIncomeStatementAccountActivity {
  readonly accountId: string;
  readonly currency: string;
  readonly debit: number;
  readonly credit: number;
}

export interface AccountingIncomeStatementProjectionInput {
  readonly accounts: readonly AccountingAccountAggregate[];
  readonly activity: readonly AccountingIncomeStatementAccountActivity[];
  readonly currency?: string;
  readonly entryDateFrom?: Date;
  readonly entryDateTo?: Date;
  readonly generatedAt: Date;
}

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class AccountingIncomeStatementProjectionService {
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
    input: AccountingIncomeStatementProjectionInput,
  ): AccountingIncomeStatementReport {
    this.ensureInput(input);

    const accounts = input.accounts
      .filter(
        (account) =>
          account.isActive() &&
          (account.type.value === 'REVENUE' ||
            account.type.value === 'EXPENSE'),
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

    const currencySections: AccountingIncomeStatementCurrencySection[] =
      currencies.map((currency) => {
        const revenueAccounts: AccountingReportAccountRow[] = [];
        const expenseAccounts: AccountingReportAccountRow[] = [];

        let totalRevenue = 0;
        let totalExpenses = 0;

        for (const account of accounts) {
          const activityKey = this.createActivityKey(
            account.id.value,
            currency,
          );

          const activity = accountActivity.get(activityKey) ?? {
            debit: 0,
            credit: 0,
          };

          const accountRow = this.projectAccount(account, activity);

          if (account.type.value === 'REVENUE') {
            revenueAccounts.push(accountRow);

            totalRevenue = this.addSignedAmounts(
              totalRevenue,
              this.calculateRevenue(activity),
            );

            continue;
          }

          expenseAccounts.push(accountRow);

          totalExpenses = this.addSignedAmounts(
            totalExpenses,
            this.calculateExpenses(activity),
          );
        }

        return {
          currency,
          revenueAccounts,
          expenseAccounts,
          totalRevenue,
          totalExpenses,
          netIncome: this.addSignedAmounts(totalRevenue, -totalExpenses),
        };
      });

    return {
      ...(input.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(input.entryDateFrom.getTime()) }
        : {}),
      ...(input.entryDateTo !== undefined
        ? { entryDateTo: new Date(input.entryDateTo.getTime()) }
        : {}),
      generatedAt: new Date(input.generatedAt.getTime()),
      currencies: currencySections,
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
  // Revenue and Expense Calculations
  // ---------------------------------------------------------------------------

  /**
   * Revenue has a normal credit balance.
   *
   * Revenue = credits - debits.
   *
   * A negative result represents a net debit balance in a revenue account.
   */
  private calculateRevenue(activity: AccountingReportDebitCredit): number {
    return activity.credit - activity.debit;
  }

  /**
   * Expenses have a normal debit balance.
   *
   * Expenses = debits - credits.
   *
   * A negative result represents a net credit balance in an expense account.
   */
  private calculateExpenses(activity: AccountingReportDebitCredit): number {
    return activity.debit - activity.credit;
  }

  // ---------------------------------------------------------------------------
  // Signed Amount Accumulation
  // ---------------------------------------------------------------------------

  /**
   * Accumulates signed report values safely.
   *
   * Unlike AccountingReportCalculationService.addAmounts(), this method
   * permits negative values because abnormal account balances can reduce
   * revenue or expenses.
   */
  private addSignedAmounts(left: number, right: number): number {
    if (!Number.isSafeInteger(left) || !Number.isSafeInteger(right)) {
      throw new Error(
        'Accounting Income Statement values must be safe integers.',
      );
    }

    const result = left + right;

    if (!Number.isSafeInteger(result)) {
      throw new Error(
        'Accounting Income Statement calculation exceeds the maximum safe integer.',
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
        'Accounting Income Statement activity contains an invalid grouping key.',
      );
    }

    return key.slice(separatorIndex + 1);
  }

  // ---------------------------------------------------------------------------
  // Activity Grouping
  // ---------------------------------------------------------------------------

  private groupActivity(
    activity: readonly AccountingIncomeStatementAccountActivity[],
  ): Map<string, AccountingReportDebitCredit> {
    const grouped = new Map<string, AccountingReportDebitCredit>();

    for (const item of activity) {
      const accountId = item.accountId.trim();
      const currency = this.normalizeCurrency(item.currency);

      if (!accountId) {
        throw new Error(
          'Accounting Income Statement activity requires an account identity.',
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

  private ensureInput(input: AccountingIncomeStatementProjectionInput): void {
    if (!input || typeof input !== 'object') {
      throw new Error(
        'Accounting Income Statement projection input is required.',
      );
    }

    if (!Array.isArray(input.accounts)) {
      throw new Error('Accounting Income Statement accounts must be an array.');
    }

    if (!Array.isArray(input.activity)) {
      throw new Error('Accounting Income Statement activity must be an array.');
    }

    if (
      !(input.generatedAt instanceof Date) ||
      Number.isNaN(input.generatedAt.getTime())
    ) {
      throw new Error(
        'Accounting Income Statement generatedAt must be a valid date.',
      );
    }

    if (
      input.entryDateFrom !== undefined &&
      (!(input.entryDateFrom instanceof Date) ||
        Number.isNaN(input.entryDateFrom.getTime()))
    ) {
      throw new Error(
        'Accounting Income Statement entryDateFrom must be a valid date.',
      );
    }

    if (
      input.entryDateTo !== undefined &&
      (!(input.entryDateTo instanceof Date) ||
        Number.isNaN(input.entryDateTo.getTime()))
    ) {
      throw new Error(
        'Accounting Income Statement entryDateTo must be a valid date.',
      );
    }

    if (
      input.entryDateFrom !== undefined &&
      input.entryDateTo !== undefined &&
      input.entryDateFrom.getTime() > input.entryDateTo.getTime()
    ) {
      throw new Error(
        'Accounting Income Statement entryDateFrom cannot be after entryDateTo.',
      );
    }

    if (input.currency !== undefined) {
      this.normalizeCurrency(input.currency);
    }
  }

  private ensureAmount(amount: number, field: string): void {
    if (!Number.isSafeInteger(amount) || amount < 0) {
      throw new Error(
        `Accounting Income Statement ${field} amount must be a non-negative safe integer.`,
      );
    }
  }

  private normalizeCurrency(currency: string): string {
    if (typeof currency !== 'string') {
      throw new Error('Accounting Income Statement currency must be a string.');
    }

    const normalized = currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(normalized)) {
      throw new Error(
        'Accounting Income Statement currency must be a valid three-letter currency code.',
      );
    }

    return normalized;
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingIncomeStatementProjectionService;
