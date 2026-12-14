import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface PlatformOwnershipAuditEventTypeProps {
  value: PlatformOwnershipAuditEventTypeValue;
}

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/**
 * Types of audit events supported by the Platform Ownership domain.
 *
 * OWNER_INITIALIZED
 *   Initial platform ownership has been established.
 *
 * OWNER_IDENTITY_UPDATED
 *   The designated owner's Identity reference has been updated.
 *
 * OWNERSHIP_CHANGE_REQUESTED
 *   An ownership change request has been submitted.
 *
 * OWNERSHIP_CHANGE_APPROVED
 *   An ownership change request has been approved.
 *
 * OWNERSHIP_CHANGE_REJECTED
 *   An ownership change request has been rejected.
 *
 * OWNERSHIP_CHANGE_CANCELLED
 *   An ownership change request has been cancelled.
 *
 * OWNERSHIP_TRANSFER_COMPLETED
 *   Platform ownership transfer has been completed.
 *
 * OWNERSHIP_RECOVERY_INITIATED
 *   A protected ownership recovery process has been initiated.
 *
 * OWNERSHIP_RECOVERY_COMPLETED
 *   A protected ownership recovery process has been completed.
 *
 * OWNERSHIP_PROTECTION_VIOLATION
 *   An unauthorized ownership operation has been detected.
 */
export type PlatformOwnershipAuditEventTypeValue =
  | 'OWNER_INITIALIZED'
  | 'OWNER_IDENTITY_UPDATED'
  | 'OWNERSHIP_CHANGE_REQUESTED'
  | 'OWNERSHIP_CHANGE_APPROVED'
  | 'OWNERSHIP_CHANGE_REJECTED'
  | 'OWNERSHIP_CHANGE_CANCELLED'
  | 'OWNERSHIP_TRANSFER_COMPLETED'
  | 'OWNERSHIP_RECOVERY_INITIATED'
  | 'OWNERSHIP_RECOVERY_COMPLETED'
  | 'OWNERSHIP_PROTECTION_VIOLATION';

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

export const PLATFORM_OWNERSHIP_AUDIT_EVENT_TYPES: readonly PlatformOwnershipAuditEventTypeValue[] =
  [
    'OWNER_INITIALIZED',
    'OWNER_IDENTITY_UPDATED',
    'OWNERSHIP_CHANGE_REQUESTED',
    'OWNERSHIP_CHANGE_APPROVED',
    'OWNERSHIP_CHANGE_REJECTED',
    'OWNERSHIP_CHANGE_CANCELLED',
    'OWNERSHIP_TRANSFER_COMPLETED',
    'OWNERSHIP_RECOVERY_INITIATED',
    'OWNERSHIP_RECOVERY_COMPLETED',
    'OWNERSHIP_PROTECTION_VIOLATION',
  ];

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Defines the type of an audit event recorded by the Platform Ownership
 * domain.
 *
 * Each event identifies a significant ownership lifecycle operation or
 * ownership protection incident.
 */
export class PlatformOwnershipAuditEventType extends ValueObject<PlatformOwnershipAuditEventTypeProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: PlatformOwnershipAuditEventTypeValue) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): PlatformOwnershipAuditEventType {
    const normalized = value.trim().toUpperCase();

    PlatformOwnershipAuditEventType.validate(normalized);

    return new PlatformOwnershipAuditEventType(
      normalized as PlatformOwnershipAuditEventTypeValue,
    );
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!PlatformOwnershipAuditEventType.isValid(value)) {
      throw new Error(`Invalid Platform Ownership audit event type: ${value}`);
    }
  }

  // ---------------------------------------------------------------------------
  // Static Predicates
  // ---------------------------------------------------------------------------

  public static isValid(
    value: string,
  ): value is PlatformOwnershipAuditEventTypeValue {
    return PLATFORM_OWNERSHIP_AUDIT_EVENT_TYPES.includes(
      value as PlatformOwnershipAuditEventTypeValue,
    );
  }

  // ---------------------------------------------------------------------------
  // Instance Predicates
  // ---------------------------------------------------------------------------

  public isOwnerInitialized(): boolean {
    return this.props.value === 'OWNER_INITIALIZED';
  }

  public isOwnerIdentityUpdated(): boolean {
    return this.props.value === 'OWNER_IDENTITY_UPDATED';
  }

  public isOwnershipChangeRequested(): boolean {
    return this.props.value === 'OWNERSHIP_CHANGE_REQUESTED';
  }

  public isOwnershipChangeApproved(): boolean {
    return this.props.value === 'OWNERSHIP_CHANGE_APPROVED';
  }

  public isOwnershipChangeRejected(): boolean {
    return this.props.value === 'OWNERSHIP_CHANGE_REJECTED';
  }

  public isOwnershipChangeCancelled(): boolean {
    return this.props.value === 'OWNERSHIP_CHANGE_CANCELLED';
  }

  public isOwnershipTransferCompleted(): boolean {
    return this.props.value === 'OWNERSHIP_TRANSFER_COMPLETED';
  }

  public isOwnershipRecoveryInitiated(): boolean {
    return this.props.value === 'OWNERSHIP_RECOVERY_INITIATED';
  }

  public isOwnershipRecoveryCompleted(): boolean {
    return this.props.value === 'OWNERSHIP_RECOVERY_COMPLETED';
  }

  public isOwnershipProtectionViolation(): boolean {
    return this.props.value === 'OWNERSHIP_PROTECTION_VIOLATION';
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  public get value(): PlatformOwnershipAuditEventTypeValue {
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

export type { PlatformOwnershipAuditEventTypeProps };
