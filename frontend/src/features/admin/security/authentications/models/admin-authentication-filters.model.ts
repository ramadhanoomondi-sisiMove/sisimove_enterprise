// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Filters Model
// -----------------------------------------------------------------------------
//
// Defines frontend directory filter state.
//
// These filters describe the admin interface state. They do not establish
// backend query capabilities or imply that corresponding HTTP endpoints exist.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuthenticationStatus,
} from './admin-authentication.enums';

/**
 * Authentication directory filters.
 */
export interface AdminAuthenticationFilters {
  /**
   * Free-text search entered by the administrator.
   *
   * Search interpretation and supported fields must be established by the
   * eventual directory API contract.
   */
  readonly search?: string;

  /**
   * Filter by one or more Authentication lifecycle statuses.
   */
  readonly statuses?: readonly AdminAuthenticationStatus[];

  /**
   * Filter by password-change requirement.
   */
  readonly passwordMustChange?: boolean;

  /**
   * Filter by minimum recorded failed authentication count.
   */
  readonly minimumFailedAuthenticationCount?: number;

  /**
   * Filter by maximum recorded failed authentication count.
   */
  readonly maximumFailedAuthenticationCount?: number;

  /**
   * Inclusive lower bound for Authentication creation date.
   *
   * ISO-8601 date-time string.
   */
  readonly createdAtFrom?: string;

  /**
   * Inclusive upper bound for Authentication creation date.
   *
   * ISO-8601 date-time string.
   */
  readonly createdAtTo?: string;
}

/**
 * Empty Authentication directory filter state.
 */
export const EMPTY_ADMIN_AUTHENTICATION_FILTERS: AdminAuthenticationFilters =
  Object.freeze({});