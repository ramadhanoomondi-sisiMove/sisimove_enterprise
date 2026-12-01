import type {
  AdminAccountingJournalLineType,
} from './admin-accounting-journal.enums';

export interface AdminAccountingCreateJournalInput {
  readonly currency: 'KES';

  readonly periodPublicId?: string;
}

export interface AdminAccountingAddJournalEntryInput {
  readonly entryDate: string;

  readonly description?: string;
}

export interface AdminAccountingAddJournalLineInput {
  /**
   * Use a public account identity in the frontend command contract.
   *
   * Resolve to backend identity in the API layer.
   */
  readonly accountPublicId: string;

  readonly type: AdminAccountingJournalLineType;

  readonly amount: number;

  readonly description?: string;
}

export interface AdminAccountingReverseJournalInput {
  readonly reason: string;
}

export type AdminAccountingJournalOperation =
  | 'create'
  | 'add-entry'
  | 'add-line'
  | 'post'
  | 'reverse';