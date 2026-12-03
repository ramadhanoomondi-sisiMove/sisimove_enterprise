// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Overview Model
// -----------------------------------------------------------------------------
//
// Defines the frontend presentation model for Authentication overview
// information.
//
// Important:
// The supplied Authentication controller does not establish an overview
// metrics endpoint. This interface describes the data required by the
// presentation layer; it must not be treated as an existing API response.
//
// Metrics must eventually come from an authoritative reporting/read model.
// Do not calculate system-wide totals from a single paginated directory page.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuthenticationStatus,
} from './admin-authentication.enums';

/**
 * Authentication counts grouped by lifecycle status.
 */
export type AdminAuthenticationStatusCounts = Readonly<
  Record<AdminAuthenticationStatus, number>
>;

/**
 * Authentication overview presentation model.
 */
export interface AdminAuthenticationOverview {
  /**
   * Total number of Authentication records in the reporting scope.
   */
  readonly totalAuthentications: number;

  /**
   * Authentication counts grouped by lifecycle status.
   */
  readonly statusCounts: AdminAuthenticationStatusCounts;

  /**
   * Number of records currently requiring a password change.
   */
  readonly passwordChangeRequiredCount: number;

  /**
   * Number of records with one or more recorded failed attempts.
   */
  readonly authenticationFailureCount: number;

  /**
   * Number of records currently in LOCKED state.
   */
  readonly lockedAuthenticationCount: number;

  /**
   * Timestamp at which the overview data was generated.
   */
  readonly generatedAt: string;
}