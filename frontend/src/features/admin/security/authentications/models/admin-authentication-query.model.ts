// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Query Model
// -----------------------------------------------------------------------------
//
// Defines the frontend query state used by the Authentication directory.
//
// This is a frontend query model, not a representation of an already-existing
// backend listing endpoint.
//
// Server-side pagination, filtering, and sorting must only be implemented
// after the backend directory contract has been established.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuthenticationFilters,
} from './admin-authentication-filters.model';

import type {
  AdminAuthenticationSortDirection,
  AdminAuthenticationSortField,
} from './admin-authentication.enums';

/**
 * Authentication directory query.
 */
export interface AdminAuthenticationQuery {
  /**
   * One-based page number.
   */
  readonly page: number;

  /**
   * Maximum number of records requested per page.
   */
  readonly pageSize: number;

  /**
   * Active directory filters.
   */
  readonly filters: AdminAuthenticationFilters;

  /**
   * Field used to order directory records.
   */
  readonly sortBy: AdminAuthenticationSortField;

  /**
   * Sort direction.
   */
  readonly sortDirection: AdminAuthenticationSortDirection;
}

/**
 * Default Authentication directory query state.
 *
 * This is frontend state only; it does not imply an API default.
 */
export const DEFAULT_ADMIN_AUTHENTICATION_QUERY: AdminAuthenticationQuery =
  Object.freeze({
    page: 1,
    pageSize: 20,
    filters: Object.freeze({}),
    sortBy: 'createdAt',
    sortDirection: 'desc',
  });