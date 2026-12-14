
/**
 * Frontend permission helpers for Admin Platform Ownership.
 *
 * IMPORTANT:
 * These checks control interface visibility and interaction only.
 * The backend must independently authorize every protected operation.
 */

export interface AdminPlatformOwnershipPermissions {
  canViewOwnership: boolean;
  canViewOwner: boolean;
  canViewChangeRequests: boolean;
  canViewAuditEvents: boolean;

  canRequestOwnershipChange: boolean;
  canReviewOwnershipChange: boolean;
  canCancelOwnOwnershipChangeRequest: boolean;

  canCompleteOwnershipTransfer: boolean;
  canInitiateOwnershipRecovery: boolean;
  canCompleteOwnershipRecovery: boolean;
}

export type AdminPlatformOwnershipPermissionKey =
  keyof AdminPlatformOwnershipPermissions;

/**
 * Default-deny permission set.
 */
export const DEFAULT_ADMIN_PLATFORM_OWNERSHIP_PERMISSIONS:
  Readonly<AdminPlatformOwnershipPermissions> = {
    canViewOwnership: false,
    canViewOwner: false,
    canViewChangeRequests: false,
    canViewAuditEvents: false,

    canRequestOwnershipChange: false,
    canReviewOwnershipChange: false,
    canCancelOwnOwnershipChangeRequest: false,

    canCompleteOwnershipTransfer: false,
    canInitiateOwnershipRecovery: false,
    canCompleteOwnershipRecovery: false,
  };

/**
 * Check one ownership permission.
 */
export function hasAdminPlatformOwnershipPermission(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
  permission: AdminPlatformOwnershipPermissionKey,
): boolean {
  return permissions?.[permission] === true;
}

/**
 * Check whether the user can view the ownership overview.
 */
export function canViewAdminPlatformOwnership(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canViewOwnership',
  );
}

/**
 * Check whether the user can request an ownership change.
 */
export function canRequestAdminPlatformOwnershipChange(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canRequestOwnershipChange',
  );
}

/**
 * Check whether the user can review an ownership change request.
 */
export function canReviewAdminPlatformOwnershipChange(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canReviewOwnershipChange',
  );
}

/**
 * Check whether the user can cancel their own request.
 */
export function canCancelOwnAdminPlatformOwnershipChange(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canCancelOwnOwnershipChangeRequest',
  );
}

/**
 * Check whether the user can complete a protected ownership transfer.
 */
export function canCompleteAdminPlatformOwnershipTransfer(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canCompleteOwnershipTransfer',
  );
}

/**
 * Check whether the user can initiate ownership recovery.
 */
export function canInitiateAdminPlatformOwnershipRecovery(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canInitiateOwnershipRecovery',
  );
}

/**
 * Check whether the user can complete ownership recovery.
 */
export function canCompleteAdminPlatformOwnershipRecovery(
  permissions: Partial<AdminPlatformOwnershipPermissions> | null | undefined,
): boolean {
  return hasAdminPlatformOwnershipPermission(
    permissions,
    'canCompleteOwnershipRecovery',
  );
}
