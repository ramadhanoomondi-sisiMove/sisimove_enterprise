export interface AdminAccountingBalanceSheetLine {
  readonly accountCode: string;

  readonly accountName: string;

  readonly amount: number;
}

export interface AdminAccountingBalanceSheet {
  readonly asOf: string;

  readonly assets: readonly AdminAccountingBalanceSheetLine[];

  readonly liabilities: readonly AdminAccountingBalanceSheetLine[];

  readonly equity: readonly AdminAccountingBalanceSheetLine[];

  readonly totalAssets: number;

  readonly totalLiabilities: number;

  readonly totalEquity: number;

  readonly isBalanced: boolean;
}