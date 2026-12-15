import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventNameProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const AUDIT_EVENT_NAME_MAX_LENGTH = 200;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies the original name of an event.
 *
 * Examples:
 * - JourneyPublished
 * - BookingConfirmed
 * - OWNER_INITIALIZED
 *
 * The event name is preserved as supplied by its authoritative source.
 */
export class AuditEventName extends ValueObject<AuditEventNameProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventName {
    const normalized = value.trim();

    AuditEventName.validate(normalized);

    return new AuditEventName(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Audit Event name cannot be empty.');
    }

    if (value.length > AUDIT_EVENT_NAME_MAX_LENGTH) {
      throw new Error(
        `Audit Event name cannot exceed ${AUDIT_EVENT_NAME_MAX_LENGTH} characters.`,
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

export type { AuditEventNameProps };