// -----------------------------------------------------------------------------
// sisiMove Admin — Devices API Endpoints
// -----------------------------------------------------------------------------
//
// Central endpoint definitions for Device management.
//
// These paths reflect the existing DevicesController contract.
// -----------------------------------------------------------------------------

const DEVICES_BASE_PATH = '/devices';

export const ADMIN_DEVICES_ENDPOINTS = {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  ACTIVE: `${DEVICES_BASE_PATH}/active`,

  COLLECTION: DEVICES_BASE_PATH,

  DETAIL: (devicePublicId: string): string =>
    `${DEVICES_BASE_PATH}/${encodeURIComponent(devicePublicId)}`,

  // ---------------------------------------------------------------------------
  // Commands
  // ---------------------------------------------------------------------------

  CREATE: DEVICES_BASE_PATH,

  TRUST: (devicePublicId: string): string =>
    `${DEVICES_BASE_PATH}/${encodeURIComponent(devicePublicId)}/trust`,

  RECORD_SEEN: (devicePublicId: string): string =>
    `${DEVICES_BASE_PATH}/${encodeURIComponent(devicePublicId)}/seen`,

  REVOKE: (devicePublicId: string): string =>
    `${DEVICES_BASE_PATH}/${encodeURIComponent(devicePublicId)}/revoke`,
} as const;