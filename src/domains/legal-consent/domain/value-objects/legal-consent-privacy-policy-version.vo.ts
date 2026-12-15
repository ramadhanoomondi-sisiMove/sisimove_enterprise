import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface LegalConsentPrivacyPolicyVersionProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const LEGAL_CONSENT_PRIVACY_POLICY_VERSION_MAX_LENGTH = 50;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the version of the Privacy Policy accepted by an Identity.
 *
 * This value corresponds to LegalConsentAcceptance.privacyPolicyVersion.
 *
 * The version is controlled by the backend and identifies the exact
 * Privacy Policy document accepted during registration.
 */
export class LegalConsentPrivacyPolicyVersion extends ValueObject<LegalConsentPrivacyPolicyVersionProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): LegalConsentPrivacyPolicyVersion {
    const normalized = value.trim();

    LegalConsentPrivacyPolicyVersion.validate(normalized);

    return new LegalConsentPrivacyPolicyVersion(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Legal Consent Privacy Policy version cannot be empty.');
    }

    if (value.length > LEGAL_CONSENT_PRIVACY_POLICY_VERSION_MAX_LENGTH) {
      throw new Error(
        `Legal Consent Privacy Policy version cannot exceed ${LEGAL_CONSENT_PRIVACY_POLICY_VERSION_MAX_LENGTH} characters.`,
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

export type { LegalConsentPrivacyPolicyVersionProps };
