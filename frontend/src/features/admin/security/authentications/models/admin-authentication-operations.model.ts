
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Operations Model
// -----------------------------------------------------------------------------
//
// Defines the frontend contracts for supported administrative Authentication
// operations.
//
// Supported operations:
//
// - Lock Authentication
// - Unlock Authentication
// - Disable Authentication
// - Change Authentication Password
//
// Activation is intentionally excluded. The current activation endpoint is
// public under the onboarding contract, not an authenticated administrative
// operation.
//
// Record-failure is excluded because it is not currently part of the
// administrative Authentication action model.
//
// Authorization decisions are enforced exclusively by the backend.
// The frontend submits requests and handles the resulting responses.
//
// -----------------------------------------------------------------------------

import type {
  AdminAuthentication,
} from './admin-authentication.model';

// =============================================================================
// Operation Types
// =============================================================================

/**
 * Supported Authentication operations.
 */
export type AdminAuthenticationOperation =
  | 'lock'
  | 'unlock'
  | 'disable'
  | 'changePassword';

/**
 * Explicit backend permission declarations for lifecycle operations.
 *
 * Password-change authorization is intentionally not represented here.
 * The backend determines whether the authenticated user may perform it.
 */
export type AdminAuthenticationOperationPermission =
  | 'authentication:lock'
  | 'authentication:unlock'
  | 'authentication:disable';

// =============================================================================
// Request Models
// =============================================================================

/**
 * Request payload for locking an Authentication.
 *
 * Mirrors the fields consumed by LockAuthenticationRequestDto.
 */
export interface AdminLockAuthenticationRequest {
  /**
   * Timestamp at which the lock takes effect.
   *
   * ISO-8601 date-time string.
   */
  readonly lockedAt: string;

  /**
   * Optional timestamp at which the lock expires.
   *
   * Omit for a lock without an expiration timestamp.
   */
  readonly lockedUntil?: string;

  /**
   * Optional reason for the current lock.
   *
   * The accepted values must be validated against the backend
   * AuthenticationFailureReason value object.
   */
  readonly reason?: string;
}

/**
 * Request payload for disabling an Authentication.
 *
 * Mirrors the optional reason consumed by DisableAuthenticationRequestDto.
 */
export interface AdminDisableAuthenticationRequest {
  /**
   * Optional reason for disabling the Authentication.
   */
  readonly reason?: string;
}

/**
 * Unlock Authentication has no request body in the current controller.
 */
export type AdminUnlockAuthenticationRequest = Record<string, never>;

/**
 * Request payload for changing an Authentication password.
 *
 * The backend owns password validation, authorization, and hashing.
 */
export interface AdminChangeAuthenticationPasswordRequest {
  /**
   * New password supplied for the Authentication.
   */
  readonly password: string;
}

// =============================================================================
// Operation Request Mapping
// =============================================================================

/**
 * Operation request payloads keyed by operation.
 */
export interface AdminAuthenticationOperationRequests {
  readonly lock: AdminLockAuthenticationRequest;
  readonly unlock: AdminUnlockAuthenticationRequest;
  readonly disable: AdminDisableAuthenticationRequest;
  readonly changePassword: AdminChangeAuthenticationPasswordRequest;
}

// =============================================================================
// Operation Results
// =============================================================================

/**
 * Operation result returned by the current Authentication endpoints.
 *
 * Each operation returns the updated Authentication response.
 */
export interface AdminAuthenticationOperationResult {
  readonly authentication: AdminAuthentication;
}

// =============================================================================
// Operation Feedback
// =============================================================================

/**
 * Feedback state for an administrative Authentication operation.
 */
export type AdminAuthenticationOperationFeedbackState =
  | 'success'
  | 'error';

/**
 * Operation feedback presented to the administrator.
 */
export interface AdminAuthenticationOperationFeedback {
  readonly operation: AdminAuthenticationOperation;
  readonly state: AdminAuthenticationOperationFeedbackState;
  readonly message: string;
}
