
// -----------------------------------------------------------------------------
// sisiMove Admin — Identity API Endpoints
// -----------------------------------------------------------------------------
//
// Central endpoint definitions for Identity management.
//
// These paths reflect the existing IdentitiesController contract.
// -----------------------------------------------------------------------------

const IDENTITIES_BASE_PATH = '/identities';

export const ADMIN_IDENTITIES_ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  COLLECTION: IDENTITIES_BASE_PATH,

  COUNT: `${IDENTITIES_BASE_PATH}/count`,

  DETAIL: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}`,

  ROLES: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/roles`,

  // ---------------------------------------------------------------------------
  // Commands
  // ---------------------------------------------------------------------------

  ACTIVATE: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/activate`,

  SUSPEND: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/suspend`,

  CLOSE: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/close`,

  CHANGE_EMAIL: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/email`,

  CHANGE_PHONE_NUMBER: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/phone-number`,

  ASSIGN_ROLE: (identityPublicId: string): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/roles`,

  REVOKE_ROLE: (
    identityPublicId: string,
    rolePublicId: string,
  ): string =>
    `${IDENTITIES_BASE_PATH}/${encodeURIComponent(identityPublicId)}/roles/${encodeURIComponent(rolePublicId)}/revoke`,
} as const;
