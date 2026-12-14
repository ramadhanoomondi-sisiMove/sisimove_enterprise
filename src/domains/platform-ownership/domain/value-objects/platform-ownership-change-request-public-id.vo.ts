import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Platform Ownership Change Request Public ID
// -----------------------------------------------------------------------------

/**
 * Public identifier of a Platform Ownership Change Request.
 *
 * Represents the externally exposed identifier used to reference an
 * ownership change request without exposing its internal database ID.
 *
 * The Platform Ownership domain owns this identifier.
 */
export class PlatformOwnershipChangeRequestPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value?: string) {
    super(value, 'POCR');
  }
}
