import { AuditLogException } from './audit-log.exception';

// -----------------------------------------------------------------------------
// Audit Log — Audit Event Not Found Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an audit event cannot be found.
 *
 * This exception indicates that no matching audit event could be
 * retrieved for the requested audit-log operation.
 */
export class AuditEventNotFoundException extends AuditLogException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(message: string = 'Audit event was not found.') {
    super('AUDIT_EVENT_NOT_FOUND', message);
  }
}
