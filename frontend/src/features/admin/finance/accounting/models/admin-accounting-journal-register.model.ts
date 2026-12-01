import type {
  AdminAccountingJournalStatus,
} from './admin-accounting-journal.enums';

export interface AdminAccountingJournalRegisterRow {
  readonly journalPublicId: string;

  readonly status: AdminAccountingJournalStatus;

  readonly description?: string;

  readonly sourceType?: string;

  readonly sourcePublicId?: string;

  readonly totalDebit: number;

  readonly totalCredit: number;

  readonly createdAt: string;

  readonly postedAt?: string;
}

export interface AdminAccountingJournalRegister {
  readonly from: string;

  readonly to: string;

  readonly rows: readonly AdminAccountingJournalRegisterRow[];

  readonly totalDebits: number;

  readonly totalCredits: number;
}