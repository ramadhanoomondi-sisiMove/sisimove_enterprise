// -----------------------------------------------------------------------------
// Admin OTP Challenge — Query Model
// -----------------------------------------------------------------------------
//
// Represents the frontend query inputs for OTP Challenge management.
//
// Backend endpoints:
//
// GET /otp-challenges/active
// GET /otp-challenges/:publicId
//
// The current backend controller does not define server-side search,
// filtering, sorting or pagination parameters.
//
// Directory filtering and pagination are therefore handled locally.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Active OTP Challenges Query
// =============================================================================

/**
 * Input for retrieving active OTP Challenges.
 *
 * The backend currently accepts no query parameters for this endpoint.
 */
export type GetAdminOtpChallengesQuery = Record<string, never>;

// =============================================================================
// Single OTP Challenge Query
// =============================================================================

export interface GetAdminOtpChallengeQuery {
  /**
   * Public identifier of the OTP Challenge.
   */
  publicId: string;
}

// =============================================================================
// Query Result Types
// =============================================================================

import type {
  AdminOtpChallenge,
  AdminOtpChallengesResponse,
  AdminOtpChallengeResponse,
} from './admin-otp-challenge.model';

export type GetAdminOtpChallengesResult = AdminOtpChallengesResponse;

export type GetAdminOtpChallengeResult = AdminOtpChallengeResponse | null;

// =============================================================================
// Directory Result
// =============================================================================

/**
 * Locally processed directory result.
 *
 * This is not a backend response contract.
 */
export interface AdminOtpChallengeDirectoryResult {
  items: AdminOtpChallenge[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}