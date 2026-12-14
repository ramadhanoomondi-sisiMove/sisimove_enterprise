import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Platform Owner Public ID
// -----------------------------------------------------------------------------

/**
 * Public identifier of a Platform Owner.
 *
 * Represents the externally exposed identifier used to reference a
 * Platform Owner without exposing its internal database identifier.
 *
 * The Platform Ownership domain owns this identifier.
 */
export class PlatformOwnerPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value?: string) {
    super(value, 'POW');
  }
}
