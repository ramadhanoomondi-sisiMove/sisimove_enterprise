// -----------------------------------------------------------------------------
// Admin Identity — Directory Page
// -----------------------------------------------------------------------------

import type { AdminIdentity } from './admin-identity.model';

/**
 * Response returned by GET /identities.
 */
export interface AdminIdentityPage {
  /** Identity records for the requested page. */
  items: AdminIdentity[];

  /** Current one-based page number. */
  page: number;

  /** Number of records requested per page. */
  pageSize: number;

  /** Total number of matching records. */
  totalItems: number;

  /** Total number of available pages. */
  totalPages: number;
}