import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Platform Owner Appointed By Public ID
// -----------------------------------------------------------------------------

/**
 * Public identity reference of the actor who appointed the Platform Owner.
 *
 * Represents the externally exposed identifier of the Identity responsible
 * for the initial appointment of the SisiMove Platform Owner.
 *
 * This value object intentionally uses the Identity public identifier
 * rather than its internal database identifier, preserving the Identity
 * bounded-context boundary.
 *
 * This reference may be absent during controlled initial provisioning.
 */
export class PlatformOwnerAppointedByPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: string) {
    super(value, 'ID');
  }
}
