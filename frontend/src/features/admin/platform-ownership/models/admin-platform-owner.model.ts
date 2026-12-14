
/**
 * sisiMove — Admin Platform Owner Model
 *
 * Represents the designated SisiMove Platform Owner.
 *
 * The owner identity is an opaque reference to the Identity domain.
 * It is not an ordinary administrator role or RBAC assignment.
 */

export interface AdminPlatformOwnerModel {
  /** Public identifier of the Platform Owner record. */
  publicId: string;

  /** Identity public identifier of the designated Platform Owner. */
  ownerIdentityPublicId: string;

  /** Date and time the owner was appointed, in ISO 8601 format. */
  appointedAt: string;

  /**
   * Identity public identifier of the appointing actor.
   * Absent when initial provisioning had no identified actor.
   */
  appointedByIdentityPublicId?: string;

  /** Optimistic concurrency version of the owner record. */
  version: number;

  /** Record creation timestamp in ISO 8601 format. */
  createdAt: string;

  /** Record last-update timestamp in ISO 8601 format. */
  updatedAt: string;
}
