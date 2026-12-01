import type {
  AdminAccountingJournalLine,
} from './admin-accounting-journal-line.model';

export interface AdminAccountingJournalEntry {
  readonly publicId: string;

  readonly entryDate: string;

  readonly description?: string;

  readonly hasDescription: boolean;

  readonly lines: readonly AdminAccountingJournalLine[];

  readonly lineCount: number;

  readonly hasLines: boolean;

  readonly createdAt: string;

  readonly updatedAt: string;
}