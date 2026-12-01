import type {
  AdminAccountingPaginationQuery,
  AdminAccountingSortQuery,
} from './admin-accounting.enums';

import type {
  AdminAccountingJournalSortField,
} from './admin-accounting-journal.enums';

import type {
  AdminAccountingJournalFilters,
} from './admin-accounting-journal-filters.model';

/**
 * Frontend query state.
 *
 * Map only fields supported by the backend query DTO.
 */
export interface AdminAccountingJournalQuery
  extends AdminAccountingJournalFilters,
    AdminAccountingPaginationQuery,
    AdminAccountingSortQuery<AdminAccountingJournalSortField> {}