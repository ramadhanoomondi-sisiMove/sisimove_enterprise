// -----------------------------------------------------------------------------
// Accounting Report Calculation Service
// -----------------------------------------------------------------------------
//
// Pure application service for Accounting report calculations.
//
// Responsibilities:
// - accumulate debit and credit amounts;
// - calculate actual account balances;
// - calculate absolute normal account balances;
// - calculate signed normal account balances;
// - calculate Trial Balance totals;
// - verify debit and credit equality;
// - protect calculations from unsafe integer overflow.
//
// Architecture:
// - uses Accounting domain value objects for account classification;
// - does not access repositories;
// - does not access Prisma;
// - does not retrieve reporting data;
// - does not mutate accounting aggregates.
//
// Monetary amounts are non-negative safe integers.
// Debit and credit direction is represented separately.
//
// Signed normal balances may be negative to represent abnormal balances.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Accounting Domain
// -----------------------------------------------------------------------------

import type { AccountingAccountType } from '../../domain/value-objects/accounting-account-type.vo';

// =============================================================================
// Contracts
// =============================================================================

export interface AccountingReportDebitCredit {
  readonly debit: number;
  readonly credit: number;
}

export interface AccountingReportBalance {
  readonly debitBalance: number;
  readonly creditBalance: number;
}

export interface AccountingReportNormalBalance {
  /**
   * Absolute net account balance.
   */
  readonly balance: number;

  /**
   * The account's normal balance side.
   */
  readonly side: 'DEBIT' | 'CREDIT';
}

export interface AccountingReportSignedNormalBalance {
  /**
   * Signed net balance relative to the account's normal balance side.
   *
   * Positive: normal balance.
   * Negative: abnormal balance.
   * Zero: no net balance.
   */
  readonly signedBalance: number;

  /**
   * The account's normal balance side.
   */
  readonly normalSide: 'DEBIT' | 'CREDIT';
}

export interface AccountingReportTotals {
  readonly totalDebits: number;
  readonly totalCredits: number;
  readonly totalDebitBalances: number;
  readonly totalCreditBalances: number;
  readonly isBalanced: boolean;
}

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class AccountingReportCalculationService {
  // ---------------------------------------------------------------------------
  // Debit / Credit Accumulation
  // ---------------------------------------------------------------------------

  public addDebitCredit(
    current: AccountingReportDebitCredit,
    debit: number,
    credit: number,
  ): AccountingReportDebitCredit {
    AccountingReportCalculationService.ensureTotals(current);
    AccountingReportCalculationService.ensureAmount(debit);
    AccountingReportCalculationService.ensureAmount(credit);

    return {
      debit: AccountingReportCalculationService.addAmounts(
        current.debit,
        debit,
      ),
      credit: AccountingReportCalculationService.addAmounts(
        current.credit,
        credit,
      ),
    };
  }

  // ---------------------------------------------------------------------------
  // Account Balance
  // ---------------------------------------------------------------------------

  /**
   * Calculates the actual net debit or credit balance.
   *
   * The resulting balances are always non-negative.
   * Only one side can contain a balance at a time.
   */
  public calculateBalance(
    totals: AccountingReportDebitCredit,
  ): AccountingReportBalance {
    AccountingReportCalculationService.ensureTotals(totals);

    if (totals.debit > totals.credit) {
      return {
        debitBalance: totals.debit - totals.credit,
        creditBalance: 0,
      };
    }

    if (totals.credit > totals.debit) {
      return {
        debitBalance: 0,
        creditBalance: totals.credit - totals.debit,
      };
    }

    return {
      debitBalance: 0,
      creditBalance: 0,
    };
  }

  // ---------------------------------------------------------------------------
  // Normal Account Balance
  // ---------------------------------------------------------------------------

  /**
   * Calculates the absolute net account balance and identifies the account's
   * normal balance side.
   *
   * Asset and Expense accounts normally carry debit balances.
   * Liability, Equity and Revenue accounts normally carry credit balances.
   *
   * The returned balance is absolute. Use calculateSignedNormalBalance()
   * when abnormal balances must be represented as negative values.
   */
  public calculateNormalBalance(
    accountType: AccountingAccountType,
    totals: AccountingReportDebitCredit,
  ): AccountingReportNormalBalance {
    AccountingReportCalculationService.ensureTotals(totals);

    const normalSide = this.resolveNormalBalanceSide(accountType);
    const balance = this.calculateBalance(totals);

    return {
      balance:
        balance.debitBalance > 0 ? balance.debitBalance : balance.creditBalance,
      side: normalSide,
    };
  }

  // ---------------------------------------------------------------------------
  // Signed Normal Account Balance
  // ---------------------------------------------------------------------------

  /**
   * Calculates the signed net balance relative to the account's normal side.
   *
   * Asset and Expense:
   *   debit - credit
   *
   * Liability, Equity and Revenue:
   *   credit - debit
   *
   * A negative result represents an abnormal balance.
   *
   * This calculation is required for accurate financial statement
   * presentation where abnormal balances must reduce the normal account
   * category rather than increase it.
   */
  public calculateSignedNormalBalance(
    accountType: AccountingAccountType,
    totals: AccountingReportDebitCredit,
  ): AccountingReportSignedNormalBalance {
    AccountingReportCalculationService.ensureTotals(totals);

    const normalSide = this.resolveNormalBalanceSide(accountType);

    const signedBalance =
      normalSide === 'DEBIT'
        ? totals.debit - totals.credit
        : totals.credit - totals.debit;

    return {
      signedBalance,
      normalSide,
    };
  }

  // ---------------------------------------------------------------------------
  // Trial Balance Totals
  // ---------------------------------------------------------------------------

  /**
   * Calculates aggregate activity and actual balances across account totals.
   *
   * Each account's net balance is calculated independently before its debit
   * or credit balance is added to the corresponding aggregate.
   */
  public calculateTrialBalanceTotals(
    accountTotals: readonly AccountingReportDebitCredit[],
  ): AccountingReportTotals {
    let totalDebits = 0;
    let totalCredits = 0;
    let totalDebitBalances = 0;
    let totalCreditBalances = 0;

    for (const account of accountTotals) {
      AccountingReportCalculationService.ensureTotals(account);

      totalDebits = AccountingReportCalculationService.addAmounts(
        totalDebits,
        account.debit,
      );

      totalCredits = AccountingReportCalculationService.addAmounts(
        totalCredits,
        account.credit,
      );

      const balance = this.calculateBalance(account);

      totalDebitBalances = AccountingReportCalculationService.addAmounts(
        totalDebitBalances,
        balance.debitBalance,
      );

      totalCreditBalances = AccountingReportCalculationService.addAmounts(
        totalCreditBalances,
        balance.creditBalance,
      );
    }

    return {
      totalDebits,
      totalCredits,
      totalDebitBalances,
      totalCreditBalances,
      isBalanced: totalDebits === totalCredits,
    };
  }

  // ---------------------------------------------------------------------------
  // Normal Balance Side Resolution
  // ---------------------------------------------------------------------------

  private resolveNormalBalanceSide(
    accountType: AccountingAccountType,
  ): 'DEBIT' | 'CREDIT' {
    if (
      accountType === undefined ||
      accountType === null ||
      typeof accountType.isAsset !== 'function' ||
      typeof accountType.isExpense !== 'function' ||
      typeof accountType.isLiability !== 'function' ||
      typeof accountType.isEquity !== 'function' ||
      typeof accountType.isRevenue !== 'function'
    ) {
      throw new Error(
        'A valid Accounting Account Type is required for normal balance calculation.',
      );
    }

    if (accountType.isAsset() || accountType.isExpense()) {
      return 'DEBIT';
    }

    if (
      accountType.isLiability() ||
      accountType.isEquity() ||
      accountType.isRevenue()
    ) {
      return 'CREDIT';
    }

    throw new Error(
      `Unsupported Accounting Account Type: ${String(accountType.value)}`,
    );
  }

  // ---------------------------------------------------------------------------
  // Safe Integer Arithmetic
  // ---------------------------------------------------------------------------

  public static addAmounts(left: number, right: number): number {
    AccountingReportCalculationService.ensureAmount(left);
    AccountingReportCalculationService.ensureAmount(right);

    const result = left + right;

    if (!Number.isSafeInteger(result)) {
      throw new Error(
        'Accounting report calculation exceeds the maximum safe integer.',
      );
    }

    return result;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static ensureAmount(value: number): void {
    if (
      typeof value !== 'number' ||
      !Number.isSafeInteger(value) ||
      value < 0
    ) {
      throw new Error(
        'Accounting report amount must be a non-negative safe integer.',
      );
    }
  }

  private static ensureTotals(totals: AccountingReportDebitCredit): void {
    if (totals === undefined || totals === null) {
      throw new Error(
        'Accounting report debit and credit totals are required.',
      );
    }

    AccountingReportCalculationService.ensureAmount(totals.debit);
    AccountingReportCalculationService.ensureAmount(totals.credit);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingReportCalculationService;
