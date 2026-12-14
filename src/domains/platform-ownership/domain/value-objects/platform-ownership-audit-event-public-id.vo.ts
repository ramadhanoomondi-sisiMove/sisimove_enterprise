import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Platform Ownership Audit Event Public ID
// -----------------------------------------------------------------------------

/**
 * Public identifier of a Platform Ownership Audit Event.
 *
 * Represents the externally exposed identifier used to reference an
 * ownership audit event without exposing its internal database identifier.
 *
 * The Platform Ownership domain owns this identifier.
 */
export class PlatformOwnershipAuditEventPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value?: string) {
    super(value, 'POAE');
  }
}
