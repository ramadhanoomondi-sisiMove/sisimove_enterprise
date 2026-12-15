import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventCorrelationIdProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const AUDIT_EVENT_CORRELATION_ID_MAX_LENGTH = 200;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies a correlation chain associated with an event.
 *
 * This value corresponds to StoredEvent.correlationId.
 *
 * Correlation identifiers allow related events across multiple components
 * or bounded contexts to be investigated together.
 */
export class AuditEventCorrelationId extends ValueObject<AuditEventCorrelationIdProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventCorrelationId {
    const normalized = value.trim();

    AuditEventCorrelationId.validate(normalized);

    return new AuditEventCorrelationId(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!value) {
      throw new Error('Audit Event correlation ID cannot be empty.');
    }

    if (value.length > AUDIT_EVENT_CORRELATION_ID_MAX_LENGTH) {
      throw new Error(
        `Audit Event correlation ID cannot exceed ${AUDIT_EVENT_CORRELATION_ID_MAX_LENGTH} characters.`,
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

export type { AuditEventCorrelationIdProps };