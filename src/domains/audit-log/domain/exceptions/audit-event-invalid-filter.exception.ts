import { AuditLogException } from './audit-log.exception';

// -----------------------------------------------------------------------------
// Audit Log — Invalid Audit Event Filter Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an audit event query contains invalid filter criteria.
 *
 * This exception indicates that the supplied filter does not satisfy
 * the validation rules required by the Audit Log domain.
 */
export class AuditEventInvalidFilterException extends AuditLogException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(message: string = 'Audit event filter is invalid.') {
    super('AUDIT_EVENT_INVALID_FILTER', message);
  }
}
