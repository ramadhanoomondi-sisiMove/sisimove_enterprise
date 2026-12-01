import type {
  AdminAccountingCurrency,
} from './admin-accounting.enums';

import type {
  AdminAccountingJournalStatus,
} from './admin-accounting-journal.enums';

import type {
  AdminAccountingJournalEntry,
} from './admin-accounting-journal-entry.model';

import type {
  AdminAccountingPostingReference,
} from './admin-accounting-posting-reference.model';

export interface AdminAccountingJournal {
  readonly publicId: string;

  readonly status: AdminAccountingJournalStatus;

  readonly isDraft: boolean;

  readonly isPosted: boolean;

  readonly isReversed: boolean;

  readonly isMutable: boolean;

  readonly canBePosted: boolean;

  readonly canBeReversed: boolean;

  /**
   * Aggregate-local capability only.
   * Backend posting validation remains authoritative.
   */
  readonly canPost: boolean;

  readonly currency: AdminAccountingCurrency;

  readonly periodPublicId?: string;

  readonly hasPeriod: boolean;

  readonly entries: readonly AdminAccountingJournalEntry[];

  readonly totalDebit: number;

  readonly totalCredit: number;

  readonly balanceDifference: number;

  readonly isBalanced: boolean;

  readonly isUnbalanced: boolean;

  readonly postingReference?: AdminAccountingPostingReference;

  readonly postedAt?: string;

  readonly reversedAt?: string;

  readonly createdAt: string;

  readonly updatedAt: string;
}