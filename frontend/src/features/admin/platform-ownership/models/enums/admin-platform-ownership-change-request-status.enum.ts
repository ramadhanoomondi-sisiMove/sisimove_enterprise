
/**
 * sisiMove — Admin Platform Ownership Change Request Status
 *
 * Mirrors the backend PlatformOwnershipChangeRequestStatus enum.
 */

export enum AdminPlatformOwnershipChangeRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
  COMPLETED = 'COMPLETED',
}

/**
 * Statuses that represent a terminal request lifecycle state.
 *
 * APPROVED is deliberately not terminal because the ownership
 * transfer must still be completed through a separate workflow.
 */
export const ADMIN_PLATFORM_OWNERSHIP_TERMINAL_STATUSES = [
  AdminPlatformOwnershipChangeRequestStatus.REJECTED,
  AdminPlatformOwnershipChangeRequestStatus.CANCELLED,
  AdminPlatformOwnershipChangeRequestStatus.EXPIRED,
  AdminPlatformOwnershipChangeRequestStatus.COMPLETED,
] as const;

export function isAdminPlatformOwnershipTerminalStatus(
  status: AdminPlatformOwnershipChangeRequestStatus,
): boolean {
  return ADMIN_PLATFORM_OWNERSHIP_TERMINAL_STATUSES.some(
    (terminalStatus) => terminalStatus === status,
  );
}

export function isAdminPlatformOwnershipChangeRequestPending(
  status: AdminPlatformOwnershipChangeRequestStatus,
): boolean {
  return status === AdminPlatformOwnershipChangeRequestStatus.PENDING;
}

export function isAdminPlatformOwnershipChangeRequestApproved(
  status: AdminPlatformOwnershipChangeRequestStatus,
): boolean {
  return status === AdminPlatformOwnershipChangeRequestStatus.APPROVED;
}
