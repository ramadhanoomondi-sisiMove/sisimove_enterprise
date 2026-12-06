
// =============================================================================
// Admin Recoveries — API Endpoints
// =============================================================================
//
// Centralized endpoint definitions for the Recovery management module.
//
// Backend controller base path:
//   /recoveries
//
// =============================================================================

const RECOVERIES_BASE_PATH = '/recoveries';

// =============================================================================
// Endpoint Definitions
// =============================================================================

export const ADMIN_RECOVERIES_ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Directory
  // ---------------------------------------------------------------------------

  LIST: RECOVERIES_BASE_PATH,

  // ---------------------------------------------------------------------------
  // Individual Recovery
  // ---------------------------------------------------------------------------

  DETAIL: (recoveryPublicId: string): string =>
    `${RECOVERIES_BASE_PATH}/${encodeURIComponent(recoveryPublicId)}`,

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------

  CREATE: RECOVERIES_BASE_PATH,

  // ---------------------------------------------------------------------------
  // Lifecycle Operations
  // ---------------------------------------------------------------------------

  COMPLETE: (recoveryPublicId: string): string =>
    `${RECOVERIES_BASE_PATH}/${encodeURIComponent(recoveryPublicId)}/complete`,

  CANCEL: (recoveryPublicId: string): string =>
    `${RECOVERIES_BASE_PATH}/${encodeURIComponent(recoveryPublicId)}/cancel`,

  EXPIRE: (recoveryPublicId: string): string =>
    `${RECOVERIES_BASE_PATH}/${encodeURIComponent(recoveryPublicId)}/expire`,
} as const;
