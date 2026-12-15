import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventTimestampProps {
  value: Date;
}

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the authoritative occurrence timestamp of an Audit Log event.
 *
 * For StoredEvent, this corresponds to eventTimestamp.
 *
 * For PlatformOwnershipAuditEvent, this corresponds to createdAt.
 */
export class AuditEventTimestamp extends ValueObject<AuditEventTimestampProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: Date) {
    super({ value: new Date(value.getTime()) });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: Date | string): AuditEventTimestamp {
    const timestamp = value instanceof Date ? value : new Date(value);

    AuditEventTimestamp.validate(timestamp);

    return new AuditEventTimestamp(timestamp);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: Date): void {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new Error('Invalid Audit Event timestamp.');
    }
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  /**
   * Returns a defensive copy so callers cannot mutate the stored timestamp.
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

export type { AuditEventTimestampProps };
