import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface AuditEventCategoryProps {
  value: AuditEventCategoryValue;
}

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/**
 * Broad classifications used by the Audit Log read model.
 *
 * DOMAIN
 *   Events produced by application domain aggregates.
 *
 * INTEGRATION
 *   Events associated with communication between system components.
 *
 * SECURITY
 *   Events concerning authentication, authorization, or security controls.
 *
 * PLATFORM_OWNERSHIP
 *   Events concerning the protected ownership lifecycle of SisiMove.
 */
export type AuditEventCategoryValue =
  'DOMAIN' | 'INTEGRATION' | 'SECURITY' | 'PLATFORM_OWNERSHIP';

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

export const AUDIT_EVENT_CATEGORIES: readonly AuditEventCategoryValue[] = [
  'DOMAIN',
  'INTEGRATION',
  'SECURITY',
  'PLATFORM_OWNERSHIP',
];

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Defines the broad category assigned to an Audit Log event.
 *
 * Category classification is an Audit Log presentation concern. It does not
 * change the original event name or source record.
 */
export class AuditEventCategory extends ValueObject<AuditEventCategoryProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: AuditEventCategoryValue) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): AuditEventCategory {
    const normalized = value.trim().toUpperCase();

    AuditEventCategory.validate(normalized);

    return new AuditEventCategory(normalized as AuditEventCategoryValue);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!AuditEventCategory.isValid(value)) {
      throw new Error(`Invalid Audit Event category: ${value}`);
    }
  }

  // ---------------------------------------------------------------------------
  // Static Predicates
  // ---------------------------------------------------------------------------

  public static isValid(value: string): value is AuditEventCategoryValue {
    return AUDIT_EVENT_CATEGORIES.includes(value as AuditEventCategoryValue);
  }

  // ---------------------------------------------------------------------------
  // Instance Predicates
  // ---------------------------------------------------------------------------

  public isDomain(): boolean {
    return this.props.value === 'DOMAIN';
  }

  public isIntegration(): boolean {
    return this.props.value === 'INTEGRATION';
  }

  public isSecurity(): boolean {
    return this.props.value === 'SECURITY';
  }

  public isPlatformOwnership(): boolean {
    return this.props.value === 'PLATFORM_OWNERSHIP';
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  public get value(): AuditEventCategoryValue {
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

export type { AuditEventCategoryProps };
