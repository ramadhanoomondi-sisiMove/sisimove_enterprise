import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventCausationIdProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const AUDIT_EVENT_CAUSATION_ID_MAX_LENGTH = 200;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies the event that directly caused another event.
 *
 * This value corresponds to StoredEvent.causationId.
 *
 * It is an opaque event reference and is not assumed to be a database ID.
 */
export class AuditEventCausationId extends ValueObject<AuditEventCausationIdProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventCausationId {
    const normalized = value.trim();

    AuditEventCausationId.validate(normalized);

    return new AuditEventCausationId(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Audit Event causation ID cannot be empty.');
    }

    if (value.length > AUDIT_EVENT_CAUSATION_ID_MAX_LENGTH) {
      throw new Error(
        `Audit Event causation ID cannot exceed ${AUDIT_EVENT_CAUSATION_ID_MAX_LENGTH} characters.`,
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

export type { AuditEventCausationIdProps };
