
import type {
  AdminPlatformOwnerModel,
} from './admin-platform-owner.model';

import type {
  AdminPlatformOwnershipChangeRequestModel,
} from './admin-platform-ownership-change-request.model';

import type {
  AdminPlatformOwnershipAuditEventModel,
} from './admin-platform-ownership-audit-event.model';

/**
 * sisiMove — Admin Platform Ownership Model
 *
 * Represents the complete Platform Ownership aggregate returned
 * by the backend.
 *
 * Aggregate structure:
 *
 * Platform Ownership
 * ├── Platform Owner
 * ├── Ownership Change Requests
 * └── Ownership Audit Events
 */

export interface AdminPlatformOwnershipModel {
  /** Current designated Platform Owner. */
  owner: AdminPlatformOwnerModel;

  /** Ownership change request history. */
  changeRequests: AdminPlatformOwnershipChangeRequestModel[];

  /** Append-only ownership audit history. */
  auditEvents: AdminPlatformOwnershipAuditEventModel[];
}
