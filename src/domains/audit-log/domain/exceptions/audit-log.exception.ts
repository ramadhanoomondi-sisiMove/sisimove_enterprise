import { DomainException } from '../../../../foundation/kernel/domain/domain-exception';

// -----------------------------------------------------------------------------
// Audit Log Exception
// -----------------------------------------------------------------------------

/**
 * Base exception for all Audit Log domain errors.
 *
 * Provides a consistent exception boundary for audit-log-related
 * business rule violations and domain failures.
 */
export abstract class AuditLogException extends DomainException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  protected constructor(code: string, message: string) {
    super(code, message);
  }
}
