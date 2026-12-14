import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface PlatformOwnershipChangeRequestStatusProps {
  value: PlatformOwnershipChangeRequestStatusValue;
}

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/**
 * Lifecycle states of a Platform Ownership Change Request.
 *
 * PENDING
 *   Request has been submitted and is awaiting review.
 *
 * APPROVED
 *   Request has been approved and is awaiting controlled completion.
 *
 * REJECTED
 *   Request has been rejected.
 *
 * CANCELLED
 *   Request has been cancelled before completion.
 *
 * EXPIRED
 *   Request has passed its permitted completion period.
 *
 * COMPLETED
 *   Ownership transfer has been successfully completed.
 */
export type PlatformOwnershipChangeRequestStatusValue =
  'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED' | 'EXPIRED' | 'COMPLETED';

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

export const PLATFORM_OWNERSHIP_CHANGE_REQUEST_STATUSES: readonly PlatformOwnershipChangeRequestStatusValue[] =
  ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'EXPIRED', 'COMPLETED'];

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Defines the lifecycle status of a Platform Ownership Change Request.
 *
 * Lifecycle:
 *
 * PENDING
 *   -> APPROVED
 *   -> REJECTED
 *   -> CANCELLED
 *   -> EXPIRED
 *
 * APPROVED
 *   -> COMPLETED
 *
 * REJECTED, CANCELLED, EXPIRED and COMPLETED are terminal states.
 *
 * Approval alone does not transfer ownership.
 */
export class PlatformOwnershipChangeRequestStatus extends ValueObject<PlatformOwnershipChangeRequestStatusProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: PlatformOwnershipChangeRequestStatusValue) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): PlatformOwnershipChangeRequestStatus {
    const normalized = value.trim().toUpperCase();

    PlatformOwnershipChangeRequestStatus.validate(normalized);

    return new PlatformOwnershipChangeRequestStatus(
      normalized as PlatformOwnershipChangeRequestStatusValue,
    );
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static validate(value: string): void {
    if (!PlatformOwnershipChangeRequestStatus.isValid(value)) {
      throw new Error(
        `Invalid Platform Ownership Change Request status: ${value}`,
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Static Predicates
  // ---------------------------------------------------------------------------

  public static isValid(
    value: string,
  ): value is PlatformOwnershipChangeRequestStatusValue {
    return PLATFORM_OWNERSHIP_CHANGE_REQUEST_STATUSES.includes(
      value as PlatformOwnershipChangeRequestStatusValue,
    );
  }

  // ---------------------------------------------------------------------------
  // Instance Predicates
  // ---------------------------------------------------------------------------

  public isPending(): boolean {
    return this.props.value === 'PENDING';
  }

  public isApproved(): boolean {
    return this.props.value === 'APPROVED';
  }

  public isRejected(): boolean {
    return this.props.value === 'REJECTED';
  }

  public isCancelled(): boolean {
    return this.props.value === 'CANCELLED';
  }

  public isExpired(): boolean {
    return this.props.value === 'EXPIRED';
  }

  public isCompleted(): boolean {
    return this.props.value === 'COMPLETED';
  }

  public isTerminal(): boolean {
    return (
      this.isRejected() ||
      this.isCancelled() ||
      this.isExpired() ||
      this.isCompleted()
    );
  }

  // ---------------------------------------------------------------------------
  // Transition Predicates
  // ---------------------------------------------------------------------------

  public canApprove(): boolean {
    return this.isPending();
  }

  public canReject(): boolean {
    return this.isPending();
  }

  public canCancel(): boolean {
    return this.isPending();
  }

  public canExpire(): boolean {
    return this.isPending() || this.isApproved();
  }

  public canComplete(): boolean {
    return this.isApproved();
  }

  // ---------------------------------------------------------------------------
  // Accessor
  // ---------------------------------------------------------------------------

  public get value(): PlatformOwnershipChangeRequestStatusValue {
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

export type { PlatformOwnershipChangeRequestStatusProps };
