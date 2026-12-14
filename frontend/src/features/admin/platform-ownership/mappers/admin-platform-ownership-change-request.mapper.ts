
import type { AdminPlatformOwnershipChangeRequestModel } from '../models';

/**
 * Maps an API ownership change request into the frontend model.
 *
 * Optional properties are preserved only when supplied.
 * Date values remain ISO strings as defined by the API contract.
 */
export function mapAdminPlatformOwnershipChangeRequest(
  source: Readonly<AdminPlatformOwnershipChangeRequestModel>,
): AdminPlatformOwnershipChangeRequestModel {
  return {
    publicId: source.publicId,
    currentOwnerIdentityPublicId: source.currentOwnerIdentityPublicId,
    proposedOwnerIdentityPublicId: source.proposedOwnerIdentityPublicId,
    requestedByIdentityPublicId: source.requestedByIdentityPublicId,
    reason: source.reason,
    ...(source.metadata !== undefined && {
      metadata: { ...source.metadata },
    }),
    status: source.status,
    ...(source.reviewedByIdentityPublicId !== undefined && {
      reviewedByIdentityPublicId: source.reviewedByIdentityPublicId,
    }),
    ...(source.reviewedAt !== undefined && {
      reviewedAt: source.reviewedAt,
    }),
    ...(source.rejectionReason !== undefined && {
      rejectionReason: source.rejectionReason,
    }),
    ...(source.expiresAt !== undefined && {
      expiresAt: source.expiresAt,
    }),
    ...(source.completedAt !== undefined && {
      completedAt: source.completedAt,
    }),
    createdAt: source.createdAt,
    updatedAt: source.updatedAt,
  };
}
