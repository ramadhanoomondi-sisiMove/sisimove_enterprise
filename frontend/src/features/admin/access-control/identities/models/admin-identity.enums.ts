// -----------------------------------------------------------------------------
// Admin Identity — Enums
// -----------------------------------------------------------------------------
// These values mirror the backend IdentityStatus and directory query contract.
// -----------------------------------------------------------------------------

export enum AdminIdentityStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  CLOSED = 'CLOSED',
}

export enum AdminIdentitySortBy {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  EMAIL = 'email',
  STATUS = 'status',
}

export enum AdminIdentitySortDirection {
  ASC = 'asc',
  DESC = 'desc',
}