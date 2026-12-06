// -----------------------------------------------------------------------------
// Admin Identity — Directory Query
// -----------------------------------------------------------------------------

import type { AdminIdentityFilters } from './admin-identity-filters.model';

/**
 * Query parameters accepted by GET /identities.
 *
 * Backend defaults:
 * - page: 1
 * - pageSize: 20
 * - sortBy: createdAt
 * - sortDirection: desc
 */
export interface AdminIdentityQuery extends AdminIdentityFilters {
  /** One-based page number. */
  page?: number;

  /** Number of records per page. Backend maximum: 100. */
  pageSize?: number;
}