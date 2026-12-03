
// -----------------------------------------------------------------------------
// sisiMove Admin — Sessions API Endpoints
// -----------------------------------------------------------------------------
//
// Central endpoint definitions for administrative Session operations.
//
// Responsibilities:
//
// - Define canonical Sessions API paths.
// - Build resource-specific endpoint paths.
// - Keep endpoint construction separate from HTTP execution.
//
// Non-responsibilities:
//
// - HTTP communication.
// - Authentication.
// - Request payload construction.
// - Response mapping.
// - Session lifecycle logic.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Endpoints
// =============================================================================

const SESSIONS_BASE_PATH = '/sessions';

export const ADMIN_SESSIONS_ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Session collection
  // ---------------------------------------------------------------------------

  collection: SESSIONS_BASE_PATH,

  // ---------------------------------------------------------------------------
  // Active Sessions
  // ---------------------------------------------------------------------------

  active: `${SESSIONS_BASE_PATH}/active`,

  // ---------------------------------------------------------------------------
  // Individual Session
  // ---------------------------------------------------------------------------

  detail: (sessionPublicId: string): string =>
    `${SESSIONS_BASE_PATH}/${encodeURIComponent(sessionPublicId)}`,

  // ---------------------------------------------------------------------------
  // Session Operations
  // ---------------------------------------------------------------------------

  revoke: (sessionPublicId: string): string =>
    `${SESSIONS_BASE_PATH}/${encodeURIComponent(sessionPublicId)}/revoke`,

  expire: (sessionPublicId: string): string =>
    `${SESSIONS_BASE_PATH}/${encodeURIComponent(sessionPublicId)}/expire`,
} as const;

// =============================================================================
// Default Export
// =============================================================================

export default ADMIN_SESSIONS_ENDPOINTS;
