import { DomainException } from '../../../../foundation/kernel/domain/domain-exception';

// -----------------------------------------------------------------------------
// Legal Consent Exception
// -----------------------------------------------------------------------------

/**
 * Base exception for all Legal Consent domain errors.
 *
 * Provides a consistent exception boundary for legal-consent-related
 * business rule violations and domain failures.
 */
export abstract class LegalConsentException extends DomainException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  protected constructor(code: string, message: string) {
    super(code, message);
  }
}
