
import type { AdminPlatformOwnershipAuditEventModel } from '../models';
import type { AdminPlatformOwnershipAuditEventType } from '../models';

/**
 * Ownership audit event domain types.
 */

export type AdminPlatformOwnershipAuditEvent =
  AdminPlatformOwnershipAuditEventModel;

/**
 * Audit event type.
 */
export type AdminPlatformOwnershipAuditEventKind =
  AdminPlatformOwnershipAuditEventType;

/**
 * Audit event summary for administrative timelines.
 */
export interface AdminPlatformOwnershipAuditEventSummary {
  publicId: string;
  type: AdminPlatformOwnershipAuditEventType;
  actorIdentityPublicId?: string;
  previousOwnerIdentityPublicId?: string;
  newOwnerIdentityPublicId?: string;
  changeRequestPublicId?: string;
  createdAt: string;
}
