// -----------------------------------------------------------------------------
// Accounting General Ledger Projection Service
// -----------------------------------------------------------------------------
//
// Pure application service for constructing the Accounting General Ledger.
//
// Responsibilities:
// - project a specific Accounting Account;
// - group opening activity by currency;
// - group period transactions by currency;
// - calculate opening balances;
// - calculate chronological running balances;
// - calculate period debit and credit totals;
// - calculate closing balances;
// - preserve separate currency sections;
// - produce the General Ledger response contract.
//
// Architecture:
// - consumes a rehydrated Accounting Account aggregate;
// - consumes pre-filtered opening activity;
// - consumes pre-filtered period transactions;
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
  AccountingGeneralLedgerAccount,
  AccountingGeneralLedgerCurrencySection,
  AccountingGeneralLedgerReport,
} from '../../application/reporting/contracts/accounting-general-ledger-response';

import type { AccountingReportLedgerRow } from '../../application/reporting/read-models/accounting-report-ledger-row';

// -----------------------------------------------------------------------------
// Reporting Calculation
// -----------------------------------------------------------------------------

import {
  AccountingReportCalculationService,
  type AccountingReportBalance,
  type AccountingReportDebitCredit,
} from './accounting-report-calculation.service';

// =============================================================================
// Projection Inputs
// =============================================================================

export interface AccountingGeneralLedgerActivity {
  readonly currency: string;
  readonly debit: number;
  readonly credit: number;
}

export interface AccountingGeneralLedgerTransaction extends Omit<
  AccountingReportLedgerRow,
  'runningDebitBalance' | 'runningCreditBalance'
> {
  /**
   * Internal Accounting Account identity.
   *
   * This is used only to verify that the transaction belongs to the
   * account being projected.
   */
  readonly accountId: string;
}

export interface AccountingGeneralLedgerProjectionInput {
  readonly account: AccountingAccountAggregate;

  /**
   * Qualifying activity before entryDateFrom.
   *
   * The repository is responsible for applying historical journal
   * eligibility, date and period filters.
   */
  readonly openingActivity: readonly AccountingGeneralLedgerActivity[];

  /**
   * Qualifying transactions within the requested reporting range.
   *
   * The repository is responsible for applying journal eligibility,
   * date, period and account filters.
   */
  readonly transactions: readonly AccountingGeneralLedgerTransaction[];

  readonly currency?: string;

  readonly entryDateFrom?: Date;
  readonly entryDateTo?: Date;

  readonly generatedAt: Date;
}

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class AccountingGeneralLedgerProjectionService {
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
    input: AccountingGeneralLedgerProjectionInput,
  ): AccountingGeneralLedgerReport {
    this.ensureInput(input);

    const account = input.account;
    const accountId = account.id.value;

    const requestedCurrency =
      input.currency !== undefined
        ? this.normalizeCurrency(input.currency)
        : undefined;

    const openingActivity = this.groupOpeningActivity(input.openingActivity);

    const transactions = this.groupTransactions(input.transactions, accountId);

    const currencies = this.resolveCurrencies(
      openingActivity,
      transactions,
      requestedCurrency,
    );

    const currencySections: AccountingGeneralLedgerCurrencySection[] =
      currencies.map((currency) =>
        this.projectCurrencySection(
          currency,
          openingActivity.get(currency) ?? this.emptyTotals(),
          transactions.get(currency) ?? [],
        ),
      );

    return {
      account: this.projectAccount(account),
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
  ): AccountingGeneralLedgerAccount {
    return {
      accountPublicId: account.publicId.value,
      accountCode: account.code.value,
      accountName: account.name.value,
      accountType: account.type.value,
    };
  }

  // ---------------------------------------------------------------------------
  // Currency Section Projection
  // ---------------------------------------------------------------------------

  private projectCurrencySection(
    currency: string,
    openingActivity: AccountingReportDebitCredit,
    transactions: readonly AccountingGeneralLedgerTransaction[],
  ): AccountingGeneralLedgerCurrencySection {
    let runningActivity: AccountingReportDebitCredit = {
      debit: openingActivity.debit,
      credit: openingActivity.credit,
    };

    const openingBalance = this.calculateBalance(runningActivity);

    let totalDebits = 0;
    let totalCredits = 0;

    const projectedTransactions: AccountingReportLedgerRow[] = [...transactions]
      .sort((left, right) => this.compareTransactions(left, right))
      .map((transaction) => {
        const debit = transaction.debitAmount;
        const credit = transaction.creditAmount;

        totalDebits = AccountingReportCalculationService.addAmounts(
          totalDebits,
          debit,
        );

        totalCredits = AccountingReportCalculationService.addAmounts(
          totalCredits,
          credit,
        );

        runningActivity = this.calculationService.addDebitCredit(
          runningActivity,
          debit,
          credit,
        );

        const runningBalance = this.calculateBalance(runningActivity);

        return {
          journalPublicId: transaction.journalPublicId,
          journalReference: transaction.journalReference,
          journalEntryPublicId: transaction.journalEntryPublicId,
          journalLinePublicId: transaction.journalLinePublicId,
          entryDate: new Date(transaction.entryDate.getTime()),
          description: transaction.description,
          debitAmount: debit,
          creditAmount: credit,
          currency,
          runningDebitBalance: runningBalance.debitBalance,
          runningCreditBalance: runningBalance.creditBalance,
        };
      });

    return {
      currency,
      openingBalance,
      totalDebits,
      totalCredits,
      transactions: projectedTransactions,
      closingBalance: this.calculateBalance(runningActivity),
    };
  }

  // ---------------------------------------------------------------------------
  // Opening Activity Grouping
  // ---------------------------------------------------------------------------

  private groupOpeningActivity(
    activity: readonly AccountingGeneralLedgerActivity[],
  ): Map<string, AccountingReportDebitCredit> {
    const grouped = new Map<string, AccountingReportDebitCredit>();

    for (const item of activity) {
      this.ensureActivity(item);

      const currency = this.normalizeCurrency(item.currency);
      const current = grouped.get(currency) ?? this.emptyTotals();

      grouped.set(
        currency,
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
  // Transaction Grouping
  // ---------------------------------------------------------------------------

  private groupTransactions(
    transactions: readonly AccountingGeneralLedgerTransaction[],
    accountId: string,
  ): Map<string, AccountingGeneralLedgerTransaction[]> {
    const grouped = new Map<string, AccountingGeneralLedgerTransaction[]>();

    for (const transaction of transactions) {
      this.ensureTransaction(transaction, accountId);

      const currency = this.normalizeCurrency(transaction.currency);
      const current = grouped.get(currency) ?? [];

      current.push(transaction);
      grouped.set(currency, current);
    }

    return grouped;
  }

  // ---------------------------------------------------------------------------
  // Currency Resolution
  // ---------------------------------------------------------------------------

  private resolveCurrencies(
    openingActivity: ReadonlyMap<string, AccountingReportDebitCredit>,
    transactions: ReadonlyMap<
      string,
      readonly AccountingGeneralLedgerTransaction[]
    >,
    requestedCurrency?: string,
  ): string[] {
    if (requestedCurrency !== undefined) {
      return [requestedCurrency];
    }

    const currencies = new Set<string>();

    for (const currency of openingActivity.keys()) {
      currencies.add(currency);
    }

    for (const currency of transactions.keys()) {
      currencies.add(currency);
    }

    return currencies.size > 0
      ? [...currencies].sort((left, right) => left.localeCompare(right))
      : ['KES'];
  }

  // ---------------------------------------------------------------------------
  // Transaction Ordering
  // ---------------------------------------------------------------------------

  private compareTransactions(
    left: AccountingGeneralLedgerTransaction,
    right: AccountingGeneralLedgerTransaction,
  ): number {
    const dateDifference = left.entryDate.getTime() - right.entryDate.getTime();

    if (dateDifference !== 0) {
      return dateDifference;
    }

    const entryDifference = left.journalEntryPublicId.localeCompare(
      right.journalEntryPublicId,
    );

    if (entryDifference !== 0) {
      return entryDifference;
    }

    return left.journalLinePublicId.localeCompare(right.journalLinePublicId);
  }

  // ---------------------------------------------------------------------------
  // Balance Calculation
  // ---------------------------------------------------------------------------

  private calculateBalance(
    activity: AccountingReportDebitCredit,
  ): AccountingReportBalance {
    return this.calculationService.calculateBalance(activity);
  }

  // ---------------------------------------------------------------------------
  // Empty Totals
  // ---------------------------------------------------------------------------

  private emptyTotals(): AccountingReportDebitCredit {
    return {
      debit: 0,
      credit: 0,
    };
  }

  // ---------------------------------------------------------------------------
  // Currency Normalization
  // ---------------------------------------------------------------------------

  private normalizeCurrency(currency: string): string {
    const normalized = currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(normalized)) {
      throw new Error(
        'Accounting General Ledger currency must be a valid three-letter code.',
      );
    }

    return normalized;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private ensureInput(input: AccountingGeneralLedgerProjectionInput): void {
    if (input === undefined || input === null) {
      throw new Error(
        'Accounting General Ledger projection input is required.',
      );
    }

    if (input.account === undefined || input.account === null) {
      throw new Error('Accounting General Ledger account is required.');
    }

    if (!Array.isArray(input.openingActivity)) {
      throw new Error(
        'Accounting General Ledger opening activity must be an array.',
      );
    }

    if (!Array.isArray(input.transactions)) {
      throw new Error(
        'Accounting General Ledger transactions must be an array.',
      );
    }

    if (
      input.currency !== undefined &&
      (typeof input.currency !== 'string' || input.currency.trim().length === 0)
    ) {
      throw new Error(
        'Accounting General Ledger currency must be a non-empty string when supplied.',
      );
    }

    if (input.currency !== undefined) {
      this.normalizeCurrency(input.currency);
    }

    if (input.entryDateFrom !== undefined) {
      this.ensureValidDate(input.entryDateFrom, 'entry-date start');
    }

    if (input.entryDateTo !== undefined) {
      this.ensureValidDate(input.entryDateTo, 'entry-date end');
    }

    if (
      input.entryDateFrom !== undefined &&
      input.entryDateTo !== undefined &&
      input.entryDateFrom.getTime() > input.entryDateTo.getTime()
    ) {
      throw new Error(
        'Accounting General Ledger entry-date start must not be after its end.',
      );
    }

    this.ensureValidDate(input.generatedAt, 'generation date');
  }

  private ensureActivity(activity: AccountingGeneralLedgerActivity): void {
    if (
      activity === undefined ||
      activity === null ||
      typeof activity.currency !== 'string'
    ) {
      throw new Error(
        'Accounting General Ledger opening activity contains invalid currency data.',
      );
    }

    this.normalizeCurrency(activity.currency);

    AccountingReportCalculationService.addAmounts(0, activity.debit);

    AccountingReportCalculationService.addAmounts(0, activity.credit);
  }

  private ensureTransaction(
    transaction: AccountingGeneralLedgerTransaction,
    accountId: string,
  ): void {
    if (
      transaction === undefined ||
      transaction === null ||
      transaction.accountId !== accountId ||
      typeof transaction.currency !== 'string' ||
      typeof transaction.journalPublicId !== 'string' ||
      transaction.journalPublicId.trim().length === 0 ||
      typeof transaction.journalReference !== 'string' ||
      typeof transaction.journalEntryPublicId !== 'string' ||
      transaction.journalEntryPublicId.trim().length === 0 ||
      typeof transaction.journalLinePublicId !== 'string' ||
      transaction.journalLinePublicId.trim().length === 0 ||
      typeof transaction.description !== 'string'
    ) {
      throw new Error(
        'Accounting General Ledger contains an invalid transaction.',
      );
    }

    this.ensureValidDate(transaction.entryDate, 'transaction entry date');
    this.normalizeCurrency(transaction.currency);

    AccountingReportCalculationService.addAmounts(0, transaction.debitAmount);

    AccountingReportCalculationService.addAmounts(0, transaction.creditAmount);
  }

  private ensureValidDate(date: Date, description: string): void {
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

export default AccountingGeneralLedgerProjectionService;
