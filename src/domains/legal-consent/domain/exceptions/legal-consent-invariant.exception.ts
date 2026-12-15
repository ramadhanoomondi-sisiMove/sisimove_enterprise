import { LegalConsentException } from './legal-consent.exception';

// -----------------------------------------------------------------------------
// Legal Consent Invariant Exception
// -----------------------------------------------------------------------------

/**
 * Raised when a Legal Consent Acceptance violates a domain invariant.
 */
export class LegalConsentInvariantException extends LegalConsentException {
  public constructor(
    message: string = 'Legal Consent domain invariant violated.',
  ) {
    super('LEGAL_CONSENT_INVARIANT_VIOLATION', message);
  }
}
