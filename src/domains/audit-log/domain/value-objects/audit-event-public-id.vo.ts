import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Audit Event Public ID
// -----------------------------------------------------------------------------

/**
 * Public identifier of an Audit Log event.
 *
 * This may represent either:
 * - StoredEvent.eventId
 * - PlatformOwnershipAuditEvent.publicId
 *
 * The identifier is used to reference an event externally without exposing
 * its internal database identifier.
 */
export class AuditEventPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: string) {
    super(value, 'ID');
  }
}