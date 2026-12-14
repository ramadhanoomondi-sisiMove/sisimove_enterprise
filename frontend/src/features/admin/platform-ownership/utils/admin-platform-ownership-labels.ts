
import {
  AdminPlatformOwnershipAuditEventType,
  AdminPlatformOwnershipChangeRequestStatus,
} from '../models';

/**
 * Human-readable labels for ownership statuses and audit events.
 */

export const ADMIN_PLATFORM_OWNERSHIP_STATUS_LABELS: Record<
  AdminPlatformOwnershipChangeRequestStatus,
  string
> = {
  [AdminPlatformOwnershipChangeRequestStatus.PENDING]: 'Pending',
  [AdminPlatformOwnershipChangeRequestStatus.APPROVED]: 'Approved',
  [AdminPlatformOwnershipChangeRequestStatus.REJECTED]: 'Rejected',
  [AdminPlatformOwnershipChangeRequestStatus.CANCELLED]: 'Cancelled',
  [AdminPlatformOwnershipChangeRequestStatus.EXPIRED]: 'Expired',
  [AdminPlatformOwnershipChangeRequestStatus.COMPLETED]: 'Completed',
};

export const ADMIN_PLATFORM_OWNERSHIP_AUDIT_EVENT_LABELS: Record<
  AdminPlatformOwnershipAuditEventType,
  string
> = {
  [AdminPlatformOwnershipAuditEventType.OWNER_INITIALIZED]:
    'Platform owner initialized',

  [AdminPlatformOwnershipAuditEventType.OWNER_IDENTITY_UPDATED]:
    'Owner identity updated',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_REQUESTED]:
    'Ownership change requested',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_APPROVED]:
    'Ownership change approved',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_REJECTED]:
    'Ownership change rejected',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_CHANGE_CANCELLED]:
    'Ownership change cancelled',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_TRANSFER_COMPLETED]:
    'Ownership transfer completed',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_RECOVERY_INITIATED]:
    'Ownership recovery initiated',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_RECOVERY_COMPLETED]:
    'Ownership recovery completed',

  [AdminPlatformOwnershipAuditEventType.OWNERSHIP_PROTECTION_VIOLATION]:
    'Ownership protection violation',
};

/**
 * Get the display label for a change request status.
 */
export function getAdminPlatformOwnershipStatusLabel(
  status: AdminPlatformOwnershipChangeRequestStatus,
): string {
  return ADMIN_PLATFORM_OWNERSHIP_STATUS_LABELS[status] ?? 'Unknown status';
}

/**
 * Get the display label for an audit event.
 */
export function getAdminPlatformOwnershipAuditEventLabel(
  type: AdminPlatformOwnershipAuditEventType,
): string {
  return ADMIN_PLATFORM_OWNERSHIP_AUDIT_EVENT_LABELS[type] ??
    'Unknown audit event';
}
