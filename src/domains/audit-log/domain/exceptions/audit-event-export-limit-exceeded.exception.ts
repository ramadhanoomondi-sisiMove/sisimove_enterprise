import { AuditLogException } from './audit-log.exception';

// -----------------------------------------------------------------------------
// Audit Log — Audit Event Export Limit Exceeded Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an audit event export request exceeds the permitted limit.
 *
 * This exception protects the Audit Log export operation against
 * excessively large export requests.
 */
export class AuditEventExportLimitExceededException extends AuditLogException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Audit event export limit has been exceeded.',
  ) {
    super('AUDIT_EVENT_EXPORT_LIMIT_EXCEEDED', message);
  }
}