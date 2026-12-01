import type {
  AdminAccountingPaginationQuery,
  AdminAccountingSortQuery,
} from './admin-accounting.enums';

import type {
  AdminAccountingPeriodSortField,
} from './admin-accounting-period.enums';

import type {
  AdminAccountingPeriodFilters,
} from './admin-accounting-period-filters.model';

/**
 * Frontend query state.
 *
 * Adapt to the actual endpoint DTO in the API layer.
 */
export interface AdminAccountingPeriodQuery
  extends AdminAccountingPeriodFilters,
    AdminAccountingPaginationQuery,
    AdminAccountingSortQuery<AdminAccountingPeriodSortField> {}