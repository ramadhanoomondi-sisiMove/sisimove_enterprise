
// =============================================================================
// Admin Recovery — Enums
// =============================================================================
//
// Mirrors the Recovery enums defined by the backend Prisma schema.
//
// =============================================================================

// -----------------------------------------------------------------------------
// Recovery Type
// -----------------------------------------------------------------------------

export enum AdminRecoveryType {
  PASSWORD_RESET = 'PASSWORD_RESET',
  ACCOUNT_RECOVERY = 'ACCOUNT_RECOVERY',
}

// -----------------------------------------------------------------------------
// Recovery Status
// -----------------------------------------------------------------------------

export enum AdminRecoveryStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

// -----------------------------------------------------------------------------
// Recovery Usability
// -----------------------------------------------------------------------------
//
// Derived presentation state.
// This is NOT a persisted backend enum.
//

export enum AdminRecoveryUsability {
  USABLE = 'USABLE',
  EXPIRED = 'EXPIRED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  UNAVAILABLE = 'UNAVAILABLE',
}

// -----------------------------------------------------------------------------
// Recovery Expiry Filter
// -----------------------------------------------------------------------------

export enum AdminRecoveryExpiryFilter {
  ALL = 'ALL',
  NOT_EXPIRED = 'NOT_EXPIRED',
  EXPIRED = 'EXPIRED',
  EXPIRING_SOON = 'EXPIRING_SOON',
}

// -----------------------------------------------------------------------------
// Recovery Token Filter
// -----------------------------------------------------------------------------

export enum AdminRecoveryTokenFilter {
  ALL = 'ALL',
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
}

// -----------------------------------------------------------------------------
// Recovery Sort Field
// -----------------------------------------------------------------------------

export enum AdminRecoverySortField {
  REQUESTED_AT = 'requestedAt',
  EXPIRES_AT = 'expiresAt',
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
}

// -----------------------------------------------------------------------------
// Sort Direction
// -----------------------------------------------------------------------------

export enum AdminRecoverySortDirection {
  ASC = 'asc',
  DESC = 'desc',
}

// -----------------------------------------------------------------------------
// Recovery Operation
// -----------------------------------------------------------------------------

export enum AdminRecoveryOperation {
  CREATE = 'CREATE',
  COMPLETE = 'COMPLETE',
  CANCEL = 'CANCEL',
  EXPIRE = 'EXPIRE',
}
