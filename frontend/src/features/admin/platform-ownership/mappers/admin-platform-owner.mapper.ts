
import type { AdminPlatformOwnerModel } from '../models';

/**
 * Maps an API owner record into the frontend owner model.
 *
 * The API and frontend model currently share the same field structure.
 * This mapper creates a new object and keeps the mapping boundary explicit.
 */
export function mapAdminPlatformOwner(
  source: Readonly<AdminPlatformOwnerModel>,
): AdminPlatformOwnerModel {
  return {
    publicId: source.publicId,
    ownerIdentityPublicId: source.ownerIdentityPublicId,
    appointedAt: source.appointedAt,
    ...(source.appointedByIdentityPublicId !== undefined && {
      appointedByIdentityPublicId: source.appointedByIdentityPublicId,
    }),
    version: source.version,
    createdAt: source.createdAt,
    updatedAt: source.updatedAt,
  };
}
