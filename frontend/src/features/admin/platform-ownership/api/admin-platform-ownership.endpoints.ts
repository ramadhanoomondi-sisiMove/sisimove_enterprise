
/* -----------------------------------------------------------------------------

 * sisiMove — Admin Platform Ownership API Endpoints

 * -----------------------------------------------------------------------------

 *
 * Centralized endpoint definitions for protected Platform Ownership resources.
 *
 * Backend controller:
 *   @Controller('platform-ownership')
 *
 * Global API prefix:
 *   /api/v1
 *
 * -----------------------------------------------------------------------------
 */


// =============================================================================
// Base Endpoint
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT =
  '/platform-ownership';


// =============================================================================
// Identifier Utilities
// =============================================================================

const encodePublicId = (publicId: string): string =>
  encodeURIComponent(publicId);


// =============================================================================
// Platform Owner Verification Endpoints
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_OWNER_ENDPOINTS = {
  /**
   * GET /platform-ownership/me
   */
  ME: `${ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT}/me`,
} as const;


// =============================================================================
// Platform Ownership Resource Endpoints
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_RESOURCE_ENDPOINTS = {
  /**
   * GET /platform-ownership
   */
  ROOT: ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT,

  /**
   * GET /platform-ownership/status
   */
  STATUS: `${ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT}/status`,
} as const;


// =============================================================================
// Ownership Change Request Endpoints
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ENDPOINTS = {
  /**
   * GET /platform-ownership/change-requests
   */
  ALL: `${ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT}/change-requests`,

  /**
   * GET /platform-ownership/change-requests/:publicId
   */
  BY_PUBLIC_ID: (publicId: string) =>
    `${ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT}/change-requests/${encodePublicId(publicId)}`,

  /**
   * POST /platform-ownership/change-requests
   */
  CREATE: `${ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT}/change-requests`,
} as const;


// =============================================================================
// Ownership Change Request Action Endpoints
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ACTION_ENDPOINTS = {
  /**
   * PATCH /platform-ownership/change-requests/:publicId/approve
   */
  APPROVE: (publicId: string) =>
    `${ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ENDPOINTS.BY_PUBLIC_ID(publicId)}/approve`,

  /**
   * PATCH /platform-ownership/change-requests/:publicId/reject
   */
  REJECT: (publicId: string) =>
    `${ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ENDPOINTS.BY_PUBLIC_ID(publicId)}/reject`,

  /**
   * PATCH /platform-ownership/change-requests/:publicId/cancel
   */
  CANCEL: (publicId: string) =>
    `${ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ENDPOINTS.BY_PUBLIC_ID(publicId)}/cancel`,
} as const;


// =============================================================================
// Ownership Audit Event Endpoints
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_AUDIT_EVENT_ENDPOINTS = {
  /**
   * GET /platform-ownership/audit-events
   */
  ALL: `${ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT}/audit-events`,
} as const;


// =============================================================================
// Combined Endpoint Registry
// =============================================================================

export const ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS = {
  BASE: ADMIN_PLATFORM_OWNERSHIP_BASE_ENDPOINT,

  OWNER: ADMIN_PLATFORM_OWNERSHIP_OWNER_ENDPOINTS,

  OWNERSHIP: ADMIN_PLATFORM_OWNERSHIP_RESOURCE_ENDPOINTS,

  CHANGE_REQUESTS: ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ENDPOINTS,

  CHANGE_REQUEST_ACTIONS:
    ADMIN_PLATFORM_OWNERSHIP_CHANGE_REQUEST_ACTION_ENDPOINTS,

  AUDIT_EVENTS: ADMIN_PLATFORM_OWNERSHIP_AUDIT_EVENT_ENDPOINTS,
} as const;
