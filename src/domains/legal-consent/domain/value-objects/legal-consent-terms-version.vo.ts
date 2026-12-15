import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface LegalConsentTermsVersionProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const LEGAL_CONSENT_TERMS_VERSION_MAX_LENGTH = 50;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the version of the Terms and Conditions accepted by an Identity.
 *
 * This value corresponds to LegalConsentAcceptance.termsVersion.
 *
 * The version is controlled by the backend and identifies the exact
 * Terms and Conditions document accepted during registration.
 */
export class LegalConsentTermsVersion extends ValueObject<LegalConsentTermsVersionProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): LegalConsentTermsVersion {
    const normalized = value.trim();

    LegalConsentTermsVersion.validate(normalized);

    return new LegalConsentTermsVersion(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Legal Consent Terms version cannot be empty.');
    }

    if (value.length > LEGAL_CONSENT_TERMS_VERSION_MAX_LENGTH) {
      throw new Error(
        `Legal Consent Terms version cannot exceed ${LEGAL_CONSENT_TERMS_VERSION_MAX_LENGTH} characters.`,
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  public get value(): string {
    return this.props.value;
  }

  // ---------------------------------------------------------------------------
  // Serialization
  // ---------------------------------------------------------------------------

  public override toString(): string {
    return this.props.value;
  }
}

// -----------------------------------------------------------------------------
// Exported Types
// -----------------------------------------------------------------------------

export type { LegalConsentTermsVersionProps };