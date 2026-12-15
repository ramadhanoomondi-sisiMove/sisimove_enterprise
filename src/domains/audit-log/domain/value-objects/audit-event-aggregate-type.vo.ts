import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventAggregateTypeProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const AUDIT_EVENT_AGGREGATE_TYPE_MAX_LENGTH = 150;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies the aggregate type associated with a StoredEvent.
 *
 * This value corresponds to StoredEvent.aggregateType.
 *
 * The original aggregate type is preserved rather than converted into a
 * hard-coded list, allowing new bounded contexts to introduce aggregate
 * types without requiring changes to the Audit Log domain.
 */
export class AuditEventAggregateType extends ValueObject<AuditEventAggregateTypeProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventAggregateType {
    const normalized = value.trim();

    AuditEventAggregateType.validate(normalized);

    return new AuditEventAggregateType(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Audit Event aggregate type cannot be empty.');
    }

    if (value.length > AUDIT_EVENT_AGGREGATE_TYPE_MAX_LENGTH) {
      throw new Error(
        `Audit Event aggregate type cannot exceed ${AUDIT_EVENT_AGGREGATE_TYPE_MAX_LENGTH} characters.`,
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

export type { AuditEventAggregateTypeProps };