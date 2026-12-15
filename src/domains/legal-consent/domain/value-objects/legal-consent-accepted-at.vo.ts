import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface LegalConsentAcceptedAtProps {
  value: Date;
}

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the authoritative timestamp when an Identity accepted
 * the Terms and Conditions and Privacy Policy.
 *
 * This value corresponds to LegalConsentAcceptance.acceptedAt.
 *
 * The timestamp records when the user accepted both legal documents.
 */
export class LegalConsentAcceptedAt extends ValueObject<LegalConsentAcceptedAtProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: Date) {
    super({ value: new Date(value.getTime()) });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: Date | string): LegalConsentAcceptedAt {
    const timestamp = value instanceof Date ? value : new Date(value);

    LegalConsentAcceptedAt.validate(timestamp);

    return new LegalConsentAcceptedAt(timestamp);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: Date): void {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new Error('Invalid Legal Consent acceptance timestamp.');
    }
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  /**
   * Returns a defensive copy to prevent external mutation.
   */
  public get value(): Date {
    return new Date(this.props.value.getTime());
  }

  // ---------------------------------------------------------------------------
  // Serialization
  // ---------------------------------------------------------------------------

  public override toString(): string {
    return this.props.value.toISOString();
  }
}

// -----------------------------------------------------------------------------
// Exported Types
// -----------------------------------------------------------------------------

export type { LegalConsentAcceptedAtProps };
