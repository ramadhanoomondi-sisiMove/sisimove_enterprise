// -----------------------------------------------------------------------------
// Admin OTP Challenge — Model
// -----------------------------------------------------------------------------
//
// Represents the security-safe OTP Challenge response exposed by the backend.
//
// Backend source:
// OtpChallengeResponse
//
// Security:
// - otpHash is never exposed.
// - destination is never exposed.
// - Internal persistence IDs are never exposed.
//
// -----------------------------------------------------------------------------

import type {
  AdminOtpChallengePurpose,
  AdminOtpChallengeStatus,
} from './admin-otp-challenge.enums';

// =============================================================================
// OTP Challenge Model
// =============================================================================

export interface AdminOtpChallenge {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /**
   * Public identifier of the OTP Challenge aggregate.
   */
  publicId: string;

  /**
   * Opaque public reference to the Identity aggregate.
   */
  identityPublicId: string;

  // ---------------------------------------------------------------------------
  // Purpose
  // ---------------------------------------------------------------------------

  /**
   * Business purpose for which the OTP Challenge was created.
   */
  purpose: AdminOtpChallengePurpose;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  /**
   * Current OTP Challenge lifecycle status.
   */
  status: AdminOtpChallengeStatus;

  // ---------------------------------------------------------------------------
  // Verification Attempts
  // ---------------------------------------------------------------------------

  /**
   * Number of verification attempts already consumed.
   */
  attempts: number;

  /**
   * Maximum permitted verification attempts.
   */
  maxAttempts: number;

  /**
   * Number of verification attempts remaining.
   */
  attemptsRemaining: number;

  // ---------------------------------------------------------------------------
  // Expiration
  // ---------------------------------------------------------------------------

  /**
   * ISO 8601 timestamp at which the challenge expires.
   */
  expiresAt: string;

  // ---------------------------------------------------------------------------
  // Verification
  // ---------------------------------------------------------------------------

  /**
   * ISO 8601 timestamp at which the challenge was successfully verified.
   *
   * Absent until verification succeeds.
   */
  verifiedAt?: string;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  /**
   * ISO 8601 timestamp at which the challenge was created.
   */
  createdAt: string;

  /**
   * ISO 8601 timestamp at which the challenge was last updated.
   */
  updatedAt: string;
}

// =============================================================================
// API Response Types
// =============================================================================

/**
 * Response returned by:
 *
 * GET /otp-challenges/:publicId
 */
export type AdminOtpChallengeResponse = AdminOtpChallenge;

/**
 * Response returned by:
 *
 * GET /otp-challenges/active
 */
export type AdminOtpChallengesResponse = AdminOtpChallenge[];