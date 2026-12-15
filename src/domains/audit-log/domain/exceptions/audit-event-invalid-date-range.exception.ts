import { AuditLogException } from './audit-log.exception';

// -----------------------------------------------------------------------------
// Audit Log — Invalid Audit Event Date Range Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an audit event query contains an invalid date range.
 *
 * This exception indicates that the supplied date range violates
 * the chronological validation rules of the Audit Log domain.
 */
export class AuditEventInvalidDateRangeException extends AuditLogException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Audit event date range is invalid. The start date cannot be later than the end date.',
  ) {
    super('AUDIT_EVENT_INVALID_DATE_RANGE', message);
  }
}
