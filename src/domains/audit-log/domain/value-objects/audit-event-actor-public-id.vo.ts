import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Audit Event Actor Public ID
// -----------------------------------------------------------------------------

/**
 * Public Identity identifier of the actor responsible for an Audit Log event.
 *
 * This references Identity.publicId rather than the internal Identity
 * database identifier.
 *
 * The value object is only created when an actor identifier is present.
 * System-generated events may legitimately have no actor.
 */
export class AuditEventActorPublicId extends PublicEntityId {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: string) {
    super(value, 'ID');
  }
}
