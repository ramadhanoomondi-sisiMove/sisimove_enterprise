// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Enums
// -----------------------------------------------------------------------------
//
// Defines the canonical frontend representations of Authentication-specific
// enum values.
//
// Keep these values aligned with the Authentication domain contract.
// Do not introduce values owned by Sessions, Devices, OTP Challenges, or
// Recoveries.
//
// -----------------------------------------------------------------------------

/**
 * Authentication lifecycle status.
 *
 * Source: AuthenticationStatus.
 */
export const ADMIN_AUTHENTICATION_STATUSES = [
  'PENDING',
  'ACTIVE',
  'LOCKED',
  'DISABLED',
] as const;

export type AdminAuthenticationStatus =
  (typeof ADMIN_AUTHENTICATION_STATUSES)[number];

/**
 * Authentication directory sort direction.
 */
export const ADMIN_AUTHENTICATION_SORT_DIRECTIONS = [
  'asc',
  'desc',
] as const;

export type AdminAuthenticationSortDirection =
  (typeof ADMIN_AUTHENTICATION_SORT_DIRECTIONS)[number];

/**
 * Authentication fields supported by the frontend directory sorting model.
 *
 * These are frontend sorting capabilities. They do not imply that the
 * backend currently supports server-side sorting.
 */
export const ADMIN_AUTHENTICATION_SORT_FIELDS = [
  'createdAt',
  'updatedAt',
  'lastAuthenticatedAt',
  'lastFailedAuthenticationAt',
  'failedAuthenticationCount',
  'passwordVersion',
  'status',
] as const;

export type AdminAuthenticationSortField =
  (typeof ADMIN_AUTHENTICATION_SORT_FIELDS)[number];