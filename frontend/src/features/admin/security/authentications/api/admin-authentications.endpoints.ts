
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Endpoints
// -----------------------------------------------------------------------------
//
// Centralized HTTP paths for the Authentication feature.
//
// Backend controller:
// @Controller('authentications')
//
// Only routes confirmed by the backend controller are defined here.
//
// Do not add speculative listing, pagination, overview, or reporting routes.
//
// -----------------------------------------------------------------------------

/**
 * Authentication API base path.
 */
const AUTHENTICATIONS_BASE_PATH = '/authentications';

/**
 * Builds a path segment from an opaque public identifier.
 *
 * Encoding prevents reserved URL characters from changing the route structure.
 */
const encodePublicId = (publicId: string): string =>
  encodeURIComponent(publicId);

// =============================================================================
// Endpoints
// =============================================================================

export const ADMIN_AUTHENTICATIONS_ENDPOINTS = Object.freeze({
  /**
   * Retrieve an Authentication by its public identifier.
   *
   * GET /authentications/:authenticationPublicId
   */
  getByPublicId: (authenticationPublicId: string): string =>
    `${AUTHENTICATIONS_BASE_PATH}/${encodePublicId(authenticationPublicId)}`,

  /**
   * Retrieve an Authentication by its Identity public identifier.
   *
   * GET /authentications/identity/:identityPublicId
   */
  getByIdentityPublicId: (identityPublicId: string): string =>
    `${AUTHENTICATIONS_BASE_PATH}/identity/${encodePublicId(identityPublicId)}`,

  /**
   * Lock an Authentication.
   *
   * PATCH /authentications/:authenticationPublicId/lock
   */
  lock: (authenticationPublicId: string): string =>
    `${AUTHENTICATIONS_BASE_PATH}/${encodePublicId(authenticationPublicId)}/lock`,

  /**
   * Unlock an Authentication.
   *
   * PATCH /authentications/:authenticationPublicId/unlock
   */
  unlock: (authenticationPublicId: string): string =>
    `${AUTHENTICATIONS_BASE_PATH}/${encodePublicId(authenticationPublicId)}/unlock`,

  /**
   * Disable an Authentication.
   *
   * PATCH /authentications/:authenticationPublicId/disable
   */
  disable: (authenticationPublicId: string): string =>
    `${AUTHENTICATIONS_BASE_PATH}/${encodePublicId(authenticationPublicId)}/disable`,

  /**
   * Change an Authentication password.
   *
   * Authorization is enforced by the backend.
   *
   * PATCH /authentications/:authenticationPublicId/password
   */
  changePassword: (authenticationPublicId: string): string =>
    `${AUTHENTICATIONS_BASE_PATH}/${encodePublicId(authenticationPublicId)}/password`,
});
