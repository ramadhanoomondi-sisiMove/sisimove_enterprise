import type {
  AdminAccountingJournalStatus,
} from './admin-accounting-journal.enums';

import type {
  AdminAccountingDateRange,
} from './admin-accounting.enums';

export interface AdminAccountingJournalFilters {
  readonly search?: string;

  readonly statuses?: readonly AdminAccountingJournalStatus[];

  readonly dateRange?: AdminAccountingDateRange;

  readonly periodPublicId?: string;

  readonly sourceType?: string;

  readonly sourcePublicId?: string;
}