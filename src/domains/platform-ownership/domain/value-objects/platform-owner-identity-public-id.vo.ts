import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Platform Owner Identity Public ID
// -----------------------------------------------------------------------------

/**
 * Public identity reference of the Identity designated as the SisiMove
 * Platform Owner.
 *
 * Represents the externally exposed identifier of the Identity that owns
 * the SisiMove platform.
 *
 * This value object intentionally uses the Identity public identifier
 * rather than its internal database identifier, preserving the Identity
 * bounded-context boundary.
 */
export class PlatformOwnerIdentityPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: string) {
    super(value, 'ID');
  }
}
