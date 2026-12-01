export interface AdminAccountingGeneralLedgerRow {
  readonly journalPublicId: string;

  readonly entryPublicId: string;

  readonly entryDate: string;

  readonly description?: string;

  readonly debit: number;

  readonly credit: number;

  readonly runningBalance: number;
}

export interface AdminAccountingGeneralLedger {
  readonly accountPublicId: string;

  readonly accountCode: string;

  readonly accountName: string;

  readonly from: string;

  readonly to: string;

  readonly rows: readonly AdminAccountingGeneralLedgerRow[];

  readonly closingBalance: number;
}