// -----------------------------------------------------------------------------
// Admin Identity — Directory Filters
// -----------------------------------------------------------------------------

import type {
  AdminIdentitySortBy,
  AdminIdentitySortDirection,
  AdminIdentityStatus,
} from './admin-identity.enums';

/**
 * Optional filters accepted by GET /identities.
 *
 * The fields mirror GetIdentitiesQueryDto on the backend.
 */
export interface AdminIdentityFilters {
  /**
   * Searches email address, phone number, or public ID.
   * Backend maximum length: 200 characters.
   */
  search?: string;

  /** Filter by Identity lifecycle status. */
  status?: AdminIdentityStatus;

  /** Filter by an active role assignment public ID. */
  rolePublicId?: string;

  /** Inclusive lower bound for Identity creation time. */
  createdFrom?: string;

  /** Inclusive upper bound for Identity creation time. */
  createdTo?: string;

  /** Directory sorting field. */
  sortBy?: AdminIdentitySortBy;

  /** Directory sorting direction. */
  sortDirection?: AdminIdentitySortDirection;
}