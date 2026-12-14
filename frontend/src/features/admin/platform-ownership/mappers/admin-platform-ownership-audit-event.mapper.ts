
import type { AdminPlatformOwnershipAuditEventModel } from '../models';

/**
 * Maps an API ownership audit event into the frontend model.
 *
 * Audit records are treated as immutable display data.
 */
export function mapAdminPlatformOwnershipAuditEvent(
  source: Readonly<AdminPlatformOwnershipAuditEventModel>,
): AdminPlatformOwnershipAuditEventModel {
  return {
    publicId: source.publicId,
    type: source.type,
    ...(source.actorIdentityPublicId !== undefined && {
      actorIdentityPublicId: source.actorIdentityPublicId,
    }),
    ...(source.previousOwnerIdentityPublicId !== undefined && {
      previousOwnerIdentityPublicId: source.previousOwnerIdentityPublicId,
    }),
    ...(source.newOwnerIdentityPublicId !== undefined && {
      newOwnerIdentityPublicId: source.newOwnerIdentityPublicId,
    }),
    ...(source.changeRequestPublicId !== undefined && {
      changeRequestPublicId: source.changeRequestPublicId,
    }),
    ...(source.reason !== undefined && {
      reason: source.reason,
    }),
    ...(source.metadata !== undefined && {
      metadata: { ...source.metadata },
    }),
    createdAt: source.createdAt,
  };
}
