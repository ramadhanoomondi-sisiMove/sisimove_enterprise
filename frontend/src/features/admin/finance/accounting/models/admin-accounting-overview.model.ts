import type {
  AdminAccountingCurrency,
} from './admin-accounting.enums';

import type {
  AdminAccountingAccount,
} from './admin-accounting-account.model';

import type {
  AdminAccountingJournal,
} from './admin-accounting-journal.model';

import type {
  AdminAccountingPeriod,
} from './admin-accounting-period.model';

/**
 * UI composition model.
 *
 * This is not an assertion that a single overview endpoint exists.
 */
export interface AdminAccountingOverview {
  readonly currency: AdminAccountingCurrency;

  readonly accountSummary: {
    readonly total: number;
    readonly active: number;
  };

  readonly journalSummary: {
    readonly yearToDate: number;
    readonly posted: number;
    readonly draft: number;
    readonly reversed: number;
  };

  readonly currentPeriod: AdminAccountingPeriod | null;

  readonly trialBalance: {
    readonly totalDebits: number;
    readonly totalCredits: number;
    readonly difference: number;
    readonly isBalanced: boolean;
  } | null;

  readonly recentJournals: readonly AdminAccountingJournal[];

  readonly accountHighlights: readonly AdminAccountingAccount[];

  readonly generatedAt: string;
}