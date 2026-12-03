// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Model
// -----------------------------------------------------------------------------
//
// Represents the safe Authentication response consumed by the admin frontend.
//
// This model mirrors AuthenticationResponse.
//
// Security boundaries:
// - Never expose passwordHash.
// - Never expose plaintext passwords.
// - Never expose internal persistence identifiers.
// - Keep Identity references opaque.
// - Do not include Session, Device, Recovery, or OTP state.
//
// Backend date values are represented as ISO-8601 strings because this model
// represents data received through the HTTP JSON boundary.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuthenticationStatus,
} from './admin-authentication.enums';

/**
 * Safe Authentication representation returned by the backend.
 *
 * Mirrors AuthenticationResponse.
 */
export interface AdminAuthentication {
  // ---------------------------------------------------------------------------
  // Public Identity
  // ---------------------------------------------------------------------------

  /**
   * Public identifier of the Authentication aggregate.
   */
  readonly publicId: string;

  /**
   * Opaque public reference to the Identity aggregate.
   */
  readonly identityPublicId: string;

  // ---------------------------------------------------------------------------
  // Authentication Lifecycle
  // ---------------------------------------------------------------------------

  /**
   * Current Authentication lifecycle status.
   */
  readonly status: AdminAuthenticationStatus;

  // ---------------------------------------------------------------------------
  // Password Lifecycle
  // ---------------------------------------------------------------------------

  /**
   * Version of the current password credential.
   */
  readonly passwordVersion: number;

  /**
   * Timestamp of the most recent password change.
   *
   * Omitted when unavailable.
   */
  readonly passwordChangedAt?: string;

  /**
   * Indicates whether the password must currently be changed.
   */
  readonly passwordMustChange: boolean;

  // ---------------------------------------------------------------------------
  // Authentication Failure State
  // ---------------------------------------------------------------------------

  /**
   * Number of failed authentication attempts currently recorded.
   *
   * A non-zero value does not independently mean the Authentication is
   * locked.
   */
  readonly failedAuthenticationCount: number;

  /**
   * Timestamp of the most recent failed authentication attempt.
   */
  readonly lastFailedAuthenticationAt?: string;

  /**
   * Reason associated with the current lock state.
   *
   * Kept as a string because the response contract serializes this value as
   * a string and its complete allowed-value set is not established here.
   */
  readonly lockReason?: string;

  // ---------------------------------------------------------------------------
  // Lock State
  // ---------------------------------------------------------------------------

  /**
   * Timestamp at which Authentication was locked.
   */
  readonly lockedAt?: string;

  /**
   * Timestamp until which Authentication remains temporarily locked.
   *
   * Omitted for a lock without an expiration timestamp.
   */
  readonly lockedUntil?: string;

  // ---------------------------------------------------------------------------
  // Authentication Audit
  // ---------------------------------------------------------------------------

  /**
   * Timestamp of the most recent successful authentication.
   */
  readonly lastAuthenticatedAt?: string;

  // ---------------------------------------------------------------------------
  // Record Audit
  // ---------------------------------------------------------------------------

  /**
   * Timestamp at which Authentication was created.
   */
  readonly createdAt: string;

  /**
   * Timestamp at which Authentication was last updated.
   */
  readonly updatedAt: string;
}