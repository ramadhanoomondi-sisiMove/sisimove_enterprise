import type {
  AdminAccountingPaginationQuery,
  AdminAccountingSortQuery,
} from './admin-accounting.enums';

import type {
  AdminAccountingAccountSortField,
} from './admin-accounting-account.enums';

import type {
  AdminAccountingAccountFilters,
} from './admin-accounting-account-filters.model';

/**
 * Frontend query state.
 *
 * The API layer must adapt this model to the actual endpoint DTO.
 */
export interface AdminAccountingAccountQuery
  extends AdminAccountingAccountFilters,
    AdminAccountingPaginationQuery,
    AdminAccountingSortQuery<AdminAccountingAccountSortField> {}