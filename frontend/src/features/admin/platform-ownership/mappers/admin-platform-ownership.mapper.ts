
import type { AdminPlatformOwnershipModel } from '../models';

import { mapAdminPlatformOwner } from './admin-platform-owner.mapper';
import { mapAdminPlatformOwnershipChangeRequest } from './admin-platform-ownership-change-request.mapper';
import { mapAdminPlatformOwnershipAuditEvent } from './admin-platform-ownership-audit-event.mapper';

/**
 * Maps the complete API ownership aggregate into the frontend model.
 *
 * Nested records are delegated to their dedicated mappers so that
 * individual mapping rules remain centralized.
 */
export function mapAdminPlatformOwnership(
  source: Readonly<AdminPlatformOwnershipModel>,
): AdminPlatformOwnershipModel {
  return {
    owner: mapAdminPlatformOwner(source.owner),
    changeRequests: source.changeRequests.map(
      mapAdminPlatformOwnershipChangeRequest,
    ),
    auditEvents: source.auditEvents.map(
      mapAdminPlatformOwnershipAuditEvent,
    ),
  };
}
