export interface AdminAccountingIncomeStatementLine {
  readonly accountCode: string;

  readonly accountName: string;

  readonly amount: number;
}

export interface AdminAccountingIncomeStatement {
  readonly from: string;

  readonly to: string;

  readonly revenue: readonly AdminAccountingIncomeStatementLine[];

  readonly expenses: readonly AdminAccountingIncomeStatementLine[];

  readonly totalRevenue: number;

  readonly totalExpenses: number;

  readonly netIncome: number;
}