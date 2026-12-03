
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication API
// -----------------------------------------------------------------------------
//
// Protected HTTP adapter for administrative Authentication operations.
//
// Responsibilities:
// - Execute protected Authentication HTTP requests.
// - Use the shared authenticatedApiClient.
// - Use centralized Authentication endpoint definitions.
// - Expose typed Authentication feature operations.
// - Delegate authentication-token handling to AuthenticatedApiClient.
// - Delegate HTTP execution and error handling to the foundation HTTP layer.
//
// Non-responsibilities:
// - Reading authSessionStorage.
// - Managing access tokens.
// - Implementing HTTP transport.
// - Implementing Authentication business rules.
// - Calculating Authentication status.
// - Mapping response data.
// - Implementing directory pagination.
// - Calculating overview metrics.
// - Managing Sessions, Devices, Recoveries, or OTP Challenges.
// - Implementing frontend authorization decisions.
//
// Backend controller:
// @Controller('authentications')
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Authenticated HTTP Client
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  RequestOptions,
} from '@/foundation/http';

// -----------------------------------------------------------------------------
// Endpoints
// -----------------------------------------------------------------------------

import {
  ADMIN_AUTHENTICATIONS_ENDPOINTS,
} from './admin-authentications.endpoints';

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type {
  AdminAuthentication,
} from '../models/admin-authentication.model';

import type {
  AdminLockAuthenticationRequest,
  AdminDisableAuthenticationRequest,
  AdminChangeAuthenticationPasswordRequest,
} from '../models/admin-authentication-operations.model';

// =============================================================================
// API
// =============================================================================

/**
 * Administrative Authentication API adapter.
 *
 * All requests pass through the shared authenticated HTTP client.
 *
 * Authorization decisions are exclusively enforced by the backend.
 */
export class AdminAuthenticationsApi {
  // ===========================================================================
  // Retrieve Authentication
  // ===========================================================================

  /**
   * Retrieve an Authentication by its public identifier.
   *
   * Backend authorization:
   * authentication:read
   *
   * @returns Authentication when found, otherwise null.
   */
  public async getByPublicId(
    authenticationPublicId: string,
    options: RequestOptions = {},
  ): Promise<AdminAuthentication | null> {
    return authenticatedApiClient.get<AdminAuthentication | null>(
      ADMIN_AUTHENTICATIONS_ENDPOINTS.getByPublicId(
        authenticationPublicId,
      ),
      options,
    );
  }

  // ===========================================================================
  // Retrieve Authentication By Identity
  // ===========================================================================

  /**
   * Retrieve the Authentication associated with an Identity.
   *
   * Backend authorization:
   * authentication:read
   *
   * @returns Authentication when found, otherwise null.
   */
  public async getByIdentityPublicId(
    identityPublicId: string,
    options: RequestOptions = {},
  ): Promise<AdminAuthentication | null> {
    return authenticatedApiClient.get<AdminAuthentication | null>(
      ADMIN_AUTHENTICATIONS_ENDPOINTS.getByIdentityPublicId(
        identityPublicId,
      ),
      options,
    );
  }

  // ===========================================================================
  // Lock Authentication
  // ===========================================================================

  /**
   * Lock an Authentication.
   *
   * Authorization is enforced by the backend.
   *
   * The backend owns the lifecycle transition and its validation.
   */
  public async lock(
    authenticationPublicId: string,
    request: AdminLockAuthenticationRequest,
    options: RequestOptions = {},
  ): Promise<AdminAuthentication> {
    return authenticatedApiClient.patch<AdminAuthentication>(
      ADMIN_AUTHENTICATIONS_ENDPOINTS.lock(
        authenticationPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Unlock Authentication
  // ===========================================================================

  /**
   * Unlock an Authentication.
   *
   * Authorization is enforced by the backend.
   *
   * The current backend endpoint does not require a request body.
   */
  public async unlock(
    authenticationPublicId: string,
    options: RequestOptions = {},
  ): Promise<AdminAuthentication> {
    return authenticatedApiClient.patch<AdminAuthentication>(
      ADMIN_AUTHENTICATIONS_ENDPOINTS.unlock(
        authenticationPublicId,
      ),
      undefined,
      options,
    );
  }

  // ===========================================================================
  // Disable Authentication
  // ===========================================================================

  /**
   * Disable an Authentication.
   *
   * Authorization is enforced by the backend.
   *
   * The request body may contain an optional reason.
   */
  public async disable(
    authenticationPublicId: string,
    request: AdminDisableAuthenticationRequest = {},
    options: RequestOptions = {},
  ): Promise<AdminAuthentication> {
    return authenticatedApiClient.patch<AdminAuthentication>(
      ADMIN_AUTHENTICATIONS_ENDPOINTS.disable(
        authenticationPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Change Authentication Password
  // ===========================================================================

  /**
   * Change an Authentication password.
   *
   * Submits the requested password change to the backend.
   *
   * The backend determines whether the authenticated user is authorized
   * to perform this operation and handles password validation and hashing.
   */
  public async changePassword(
    authenticationPublicId: string,
    request: AdminChangeAuthenticationPasswordRequest,
    options: RequestOptions = {},
  ): Promise<AdminAuthentication> {
    return authenticatedApiClient.patch<AdminAuthentication>(
      ADMIN_AUTHENTICATIONS_ENDPOINTS.changePassword(
        authenticationPublicId,
      ),
      request,
      options,
    );
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

/**
 * Shared administrative Authentication API adapter.
 *
 * Feature hooks and components should import this instance rather than
 * constructing their own API adapter.
 */
export const adminAuthenticationsApi = new AdminAuthenticationsApi();

// =============================================================================
// Default Export
// =============================================================================

export default adminAuthenticationsApi;
