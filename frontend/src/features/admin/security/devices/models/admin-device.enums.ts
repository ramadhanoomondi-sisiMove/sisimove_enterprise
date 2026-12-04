// -----------------------------------------------------------------------------
// Admin — Device Enums
// -----------------------------------------------------------------------------
//
// Frontend representations of the Device domain enums.
//
// These values MUST remain aligned with the backend Prisma enums.
// -----------------------------------------------------------------------------

// =============================================================================
// Device Lifecycle
// =============================================================================

export enum AdminDeviceStatus {
  ACTIVE = 'ACTIVE',
  REVOKED = 'REVOKED',
}

// =============================================================================
// Device Trust
// =============================================================================

export enum AdminDeviceTrustLevel {
  LOW = 'LOW',
  TRUSTED = 'TRUSTED',
}

// =============================================================================
// Device Classification
// =============================================================================

export enum AdminDeviceType {
  WEB = 'WEB',
  MOBILE = 'MOBILE',
  TABLET = 'TABLET',
  DESKTOP = 'DESKTOP',
  UNKNOWN = 'UNKNOWN',
}

// =============================================================================
// Directory Filters
// =============================================================================

export enum AdminDeviceStatusFilter {
  ALL = 'ALL',
  ACTIVE = 'ACTIVE',
  REVOKED = 'REVOKED',
}

export enum AdminDeviceTrustFilter {
  ALL = 'ALL',
  LOW = 'LOW',
  TRUSTED = 'TRUSTED',
}

export enum AdminDeviceTypeFilter {
  ALL = 'ALL',
  WEB = 'WEB',
  MOBILE = 'MOBILE',
  TABLET = 'TABLET',
  DESKTOP = 'DESKTOP',
  UNKNOWN = 'UNKNOWN',
}

// =============================================================================
// Sorting
// =============================================================================

export enum AdminDeviceSortField {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  LAST_SEEN_AT = 'lastSeenAt',
  TRUSTED_AT = 'trustedAt',
  NAME = 'name',
  DEVICE_TYPE = 'deviceType',
}

export enum AdminDeviceSortDirection {
  ASC = 'asc',
  DESC = 'desc',
}

// =============================================================================
// Operations
// =============================================================================

export enum AdminDeviceOperation {
  TRUST = 'trust',
  REVOKE = 'revoke',
  RECORD_SEEN = 'recordSeen',
}

// =============================================================================
// Operation Feedback
// =============================================================================

export enum AdminDeviceOperationStatus {
  IDLE = 'idle',
  PENDING = 'pending',
  SUCCESS = 'success',
  ERROR = 'error',
}