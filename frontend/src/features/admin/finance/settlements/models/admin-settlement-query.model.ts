// -----------------------------------------------------------------------------
// Admin Settlement — Query Model
// -----------------------------------------------------------------------------

import type {
  AdminSettlementSortField,
  AdminSettlementSortOrder,
} from './admin-settlement.enums';

import type { AdminSettlementFilters } from './admin-settlement-filters.model';

export interface AdminSettlementQuery extends AdminSettlementFilters {
  /**
   * One-based page number.
   */
  readonly page?: number;

  /**
   * Maximum number of settlements per page.
   */
  readonly limit?: number;

  readonly sortBy?: AdminSettlementSortField;

  readonly sortOrder?: AdminSettlementSortOrder;
}