
import type { AdminPlatformOwnershipStatusModel } from '../models';

/**
 * Maps an API ownership status response into the frontend model.
 */
export function mapAdminPlatformOwnershipStatus(
  source: Readonly<AdminPlatformOwnershipStatusModel>,
): AdminPlatformOwnershipStatusModel {
  return {
    platformOwnerPublicId: source.platformOwnerPublicId,
    ownerIdentityPublicId: source.ownerIdentityPublicId,
    appointedAt: source.appointedAt,
    version: source.version,
    totalChangeRequests: source.totalChangeRequests,
    pendingChangeRequests: source.pendingChangeRequests,
    approvedChangeRequests: source.approvedChangeRequests,
    totalAuditEvents: source.totalAuditEvents,
    recoveryInProgress: source.recoveryInProgress,
  };
}
