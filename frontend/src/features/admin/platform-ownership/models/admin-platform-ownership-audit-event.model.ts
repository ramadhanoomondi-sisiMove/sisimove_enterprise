
import type {
  AdminPlatformOwnershipAuditEventType,
} from './enums';

/**
 * sisiMove — Admin Platform Ownership Audit Event Model
 *
 * Represents an append-only ownership audit event.
 *
 * Audit records provide a historical account of ownership
 * initialization, requests, reviews, transfers, recovery
 * and protection violations.
 */

export interface AdminPlatformOwnershipAuditEventModel {
  /** Public identifier of the audit event. */
  publicId: string;

  /** Ownership audit event classification. */
  type: AdminPlatformOwnershipAuditEventType;

  /** Identity responsible for the event, when applicable. */
  actorIdentityPublicId?: string;

  /** Previous owner identity, when applicable. */
  previousOwnerIdentityPublicId?: string;

  /** New owner identity, when applicable. */
  newOwnerIdentityPublicId?: string;

  /** Associated ownership change request public identifier. */
  changeRequestPublicId?: string;

  /** Explanation associated with the event. */
  reason?: string;

  /** Additional structured audit information. */
  metadata?: Record<string, unknown>;

  /** Audit event creation timestamp in ISO 8601 format. */
  createdAt: string;
}
