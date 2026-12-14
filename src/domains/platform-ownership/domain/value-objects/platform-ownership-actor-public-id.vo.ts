import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Platform Ownership Actor Public ID
// -----------------------------------------------------------------------------

/**
 * Public identity reference of an actor participating in a Platform
 * Ownership operation.
 *
 * Represents the externally exposed Identity public identifier of an actor
 * who requests, reviews, approves, rejects or performs an ownership
 * operation.
 *
 * This value object intentionally uses Identity.publicId rather than
 * the internal database identifier.
 */
export class PlatformOwnershipActorPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: string) {
    super(value, 'ID');
  }
}
