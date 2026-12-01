import type {
  AdminAccountingTrialBalance,
} from '../models/admin-accounting-trial-balance.model';

import type {
  AdminAccountingGeneralLedger,
} from '../models/admin-accounting-general-ledger.model';

import type {
  AdminAccountingIncomeStatement,
} from '../models/admin-accounting-income-statement.model';

import type {
  AdminAccountingBalanceSheet,
} from '../models/admin-accounting-balance-sheet.model';

import type {
  AdminAccountingCashFlow,
} from '../models/admin-accounting-cash-flow.model';

import type {
  AdminAccountingJournalRegister,
} from '../models/admin-accounting-journal-register.model';

/**
 * Maps Accounting report API responses into frontend report models.
 *
 * Report calculations and accounting classifications remain outside
 * this mapper. It only projects supplied report data into feature models.
 *
 * These methods are integration contracts until their corresponding
 * backend report endpoints/read models are confirmed.
 */
export class AdminAccountingReportsMapper {
  /**
   * Trial Balance
   */
  public static fromTrialBalance(
    response: AdminAccountingTrialBalance,
  ): AdminAccountingTrialBalance {
    return {
      asOf: response.asOf,

      rows: response.rows.map((row) => ({
        accountPublicId: row.accountPublicId,
        accountCode: row.accountCode,
        accountName: row.accountName,
        accountType: row.accountType,
        debitTotal: row.debitTotal,
        creditTotal: row.creditTotal,
        balance: row.balance,
      })),

      totalDebits: response.totalDebits,
      totalCredits: response.totalCredits,

      isBalanced: response.isBalanced,
    };
  }

  /**
   * General Ledger
   */
  public static fromGeneralLedger(
    response: AdminAccountingGeneralLedger,
  ): AdminAccountingGeneralLedger {
    return {
      accountPublicId: response.accountPublicId,
      accountCode: response.accountCode,
      accountName: response.accountName,

      from: response.from,
      to: response.to,

      rows: response.rows.map((row) => ({
        journalPublicId: row.journalPublicId,
        entryPublicId: row.entryPublicId,
        entryDate: row.entryDate,
        description: row.description,
        debit: row.debit,
        credit: row.credit,
        runningBalance: row.runningBalance,
      })),

      closingBalance: response.closingBalance,
    };
  }

  /**
   * Income Statement
   */
  public static fromIncomeStatement(
    response: AdminAccountingIncomeStatement,
  ): AdminAccountingIncomeStatement {
    return {
      from: response.from,
      to: response.to,

      revenue: response.revenue.map((line) => ({
        accountCode: line.accountCode,
        accountName: line.accountName,
        amount: line.amount,
      })),

      expenses: response.expenses.map((line) => ({
        accountCode: line.accountCode,
        accountName: line.accountName,
        amount: line.amount,
      })),

      totalRevenue: response.totalRevenue,
      totalExpenses: response.totalExpenses,
      netIncome: response.netIncome,
    };
  }

  /**
   * Balance Sheet
   */
  public static fromBalanceSheet(
    response: AdminAccountingBalanceSheet,
  ): AdminAccountingBalanceSheet {
    return {
      asOf: response.asOf,

      assets: response.assets.map((line) => ({
        accountCode: line.accountCode,
        accountName: line.accountName,
        amount: line.amount,
      })),

      liabilities: response.liabilities.map((line) => ({
        accountCode: line.accountCode,
        accountName: line.accountName,
        amount: line.amount,
      })),

      equity: response.equity.map((line) => ({
        accountCode: line.accountCode,
        accountName: line.accountName,
        amount: line.amount,
      })),

      totalAssets: response.totalAssets,
      totalLiabilities: response.totalLiabilities,
      totalEquity: response.totalEquity,

      isBalanced: response.isBalanced,
    };
  }

  /**
   * Cash Flow
   */
  public static fromCashFlow(
    response: AdminAccountingCashFlow,
  ): AdminAccountingCashFlow {
    return {
      from: response.from,
      to: response.to,

      operatingActivities: response.operatingActivities.map((line) => ({
        label: line.label,
        amount: line.amount,
      })),

      investingActivities: response.investingActivities.map((line) => ({
        label: line.label,
        amount: line.amount,
      })),

      financingActivities: response.financingActivities.map((line) => ({
        label: line.label,
        amount: line.amount,
      })),

      netChangeInCash: response.netChangeInCash,
      openingCash: response.openingCash,
      closingCash: response.closingCash,
    };
  }

  /**
   * Journal Register
   */
  public static fromJournalRegister(
    response: AdminAccountingJournalRegister,
  ): AdminAccountingJournalRegister {
    return {
      from: response.from,
      to: response.to,

      rows: response.rows.map((row) => ({
        journalPublicId: row.journalPublicId,
        status: row.status,
        description: row.description,
        sourceType: row.sourceType,
        sourcePublicId: row.sourcePublicId,
        totalDebit: row.totalDebit,
        totalCredit: row.totalCredit,
        createdAt: row.createdAt,
        postedAt: row.postedAt,
      })),

      totalDebits: response.totalDebits,
      totalCredits: response.totalCredits,
    };
  }
}

export default AdminAccountingReportsMapper;