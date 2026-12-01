/**
 * Report view contract to be implemented against a confirmed
 * backend read model.
 *
 * Amounts use the backend's documented minor/major-unit
 * convention once verified.
 */
export interface AdminAccountingTrialBalanceRow {
  readonly accountPublicId: string;

  readonly accountCode: string;

  readonly accountName: string;

  readonly accountType: string;

  readonly debitTotal: number;

  readonly creditTotal: number;

  readonly balance: number;
}

export interface AdminAccountingTrialBalance {
  readonly asOf: string;

  readonly rows: readonly AdminAccountingTrialBalanceRow[];

  readonly totalDebits: number;

  readonly totalCredits: number;

  readonly isBalanced: boolean;
}