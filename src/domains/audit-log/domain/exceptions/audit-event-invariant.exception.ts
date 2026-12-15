import { AuditLogException } from './audit-log.exception';

// -----------------------------------------------------------------------------
// Audit Log — Audit Event Invariant Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an Audit Event violates a domain-level invariant.
 *
 * This exception protects the integrity of normalized audit event records.
 */
export class AuditEventInvariantException extends AuditLogException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Audit Event domain invariant was violated.',
  ) {
    super('AUDIT_EVENT_INVARIANT_VIOLATION', message);
  }
}
