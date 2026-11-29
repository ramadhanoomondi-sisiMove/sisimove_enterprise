// -----------------------------------------------------------------------------
// Admin Settlement — Page Model
// -----------------------------------------------------------------------------

import type { AdminSettlement } from './admin-settlement.model';

export interface AdminSettlementPage<T = AdminSettlement> {
  /**
   * Records displayed on the current page.
   */
  readonly items: readonly T[];

  /**
   * Current one-based page number.
   */
  readonly page: number;

  /**
   * Maximum number of records per page.
   */
  readonly limit: number;

  /**
   * Total records matching the query.
   */
  readonly totalItems: number;

  /**
   * Total number of available pages.
   */
  readonly totalPages: number;

  readonly hasNextPage: boolean;

  readonly hasPreviousPage: boolean;
}