// -----------------------------------------------------------------------------
// Admin Settlement — Filters Model
// -----------------------------------------------------------------------------

import type { AdminSettlementStatus } from './admin-settlement.enums';

export interface AdminSettlementFilters {
  /**
   * Filter by settlement lifecycle status.
   */
  readonly status?: AdminSettlementStatus;

  /**
   * Filter by settlement currency.
   */
  readonly currency?: string;

  /**
   * Search term.
   *
   * The backend must define which settlement fields are searchable.
   */
  readonly search?: string;
}