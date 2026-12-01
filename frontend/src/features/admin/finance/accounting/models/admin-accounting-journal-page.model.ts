import type {
  AdminAccountingPageMetadata,
} from './admin-accounting.enums';

import type {
  AdminAccountingJournal,
} from './admin-accounting-journal.model';

export interface AdminAccountingJournalPage {
  readonly items: readonly AdminAccountingJournal[];

  readonly pagination: AdminAccountingPageMetadata;
}