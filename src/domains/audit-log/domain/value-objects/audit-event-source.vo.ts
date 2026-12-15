import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventSourceProps {
  value: AuditEventSourceValue;
}

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/**
 * Identifies the persistent source from which an Audit Log event originated.
 *
 * STORED_EVENT
 *   Event originating from the shared StoredEvent infrastructure.
 *
 * PLATFORM_OWNERSHIP
 *   Event originating from PlatformOwnershipAuditEvent.
 */
export type AuditEventSourceValue = 'STORED_EVENT' | 'PLATFORM_OWNERSHIP';

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

export const AUDIT_EVENT_SOURCES: readonly AuditEventSourceValue[] = [
  'STORED_EVENT',
  'PLATFORM_OWNERSHIP',
];

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Identifies the original persistence source of an Audit Log event.
 *
 * The source is retained so that an event can be traced back to its
 * authoritative record.
 */
export class AuditEventSource extends ValueObject<AuditEventSourceProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: AuditEventSourceValue) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventSource {
    const normalized = value.trim().toUpperCase();

    AuditEventSource.validate(normalized);

    return new AuditEventSource(normalized as AuditEventSourceValue);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!AuditEventSource.isValid(value)) {
      throw new Error(`Invalid Audit Event source: ${value}`);
    }
  }

  // ---------------------------------------------------------------------------
  // Static Predicates
  // ---------------------------------------------------------------------------

  public static isValid(value: string): value is AuditEventSourceValue {
    return AUDIT_EVENT_SOURCES.includes(value as AuditEventSourceValue);
  }

  // ---------------------------------------------------------------------------
  // Instance Predicates
  // ---------------------------------------------------------------------------

  public isStoredEvent(): boolean {
    return this.props.value === 'STORED_EVENT';
  }

  public isPlatformOwnership(): boolean {
    return this.props.value === 'PLATFORM_OWNERSHIP';
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  public get value(): AuditEventSourceValue {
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

export type { AuditEventSourceProps };
