
/**
 * sisiMove Admin — Permission API Endpoints
 *
 * Central endpoint definitions for Permission management.
 *
 * These paths reflect the existing PermissionsController contract.
 */

const PERMISSIONS_BASE_PATH = '/permissions';

export const ADMIN_PERMISSIONS_ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  COLLECTION: PERMISSIONS_BASE_PATH,

  DETAIL: (permissionPublicId: string): string =>
    `${PERMISSIONS_BASE_PATH}/${encodeURIComponent(permissionPublicId)}`,

  // ---------------------------------------------------------------------------
  // Commands
  // ---------------------------------------------------------------------------

  CREATE: PERMISSIONS_BASE_PATH,

  ACTIVATE: (permissionPublicId: string): string =>
    `${PERMISSIONS_BASE_PATH}/${encodeURIComponent(permissionPublicId)}/activate`,

  DEACTIVATE: (permissionPublicId: string): string =>
    `${PERMISSIONS_BASE_PATH}/${encodeURIComponent(permissionPublicId)}/deactivate`,
} as const;
