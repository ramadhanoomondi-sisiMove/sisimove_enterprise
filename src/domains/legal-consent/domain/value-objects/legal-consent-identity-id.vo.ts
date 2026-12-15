import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface LegalConsentIdentityIdProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const LEGAL_CONSENT_IDENTITY_ID_MAX_LENGTH = 200;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies the Identity associated with a Legal Consent Acceptance.
 *
 * This value corresponds to LegalConsentAcceptance.identityId.
 *
 * IMPORTANT:
 * This represents the internal Identity database identifier because
 * LegalConsentAcceptance.identityId references Identity.id.
 *
 * It does not represent Identity.publicId.
 */
export class LegalConsentIdentityId extends ValueObject<LegalConsentIdentityIdProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): LegalConsentIdentityId {
    const normalized = value.trim();

    LegalConsentIdentityId.validate(normalized);

    return new LegalConsentIdentityId(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Legal Consent Identity ID cannot be empty.');
    }

    if (value.length > LEGAL_CONSENT_IDENTITY_ID_MAX_LENGTH) {
      throw new Error(
        `Legal Consent Identity ID cannot exceed ${LEGAL_CONSENT_IDENTITY_ID_MAX_LENGTH} characters.`,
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

export type { LegalConsentIdentityIdProps };