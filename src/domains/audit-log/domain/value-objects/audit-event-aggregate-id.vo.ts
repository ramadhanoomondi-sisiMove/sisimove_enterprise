import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventAggregateIdProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const AUDIT_EVENT_AGGREGATE_ID_MAX_LENGTH = 200;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies the aggregate associated with a StoredEvent.
 *
 * This value corresponds to StoredEvent.aggregateId.
 *
 * It is an opaque reference and must not be interpreted as an internal
 * database identifier belonging to another bounded context.
 */
export class AuditEventAggregateId extends ValueObject<AuditEventAggregateIdProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventAggregateId {
    const normalized = value.trim();

    AuditEventAggregateId.validate(normalized);

    return new AuditEventAggregateId(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Audit Event aggregate ID cannot be empty.');
    }

    if (value.length > AUDIT_EVENT_AGGREGATE_ID_MAX_LENGTH) {
      throw new Error(
        `Audit Event aggregate ID cannot exceed ${AUDIT_EVENT_AGGREGATE_ID_MAX_LENGTH} characters.`,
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

export type { AuditEventAggregateIdProps };