import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface PlatformOwnershipReasonProps {
  value: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const MAX_PLATFORM_OWNERSHIP_REASON_LENGTH = 1000;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Human-readable explanation accompanying a Platform Ownership operation.
 *
 * Used to document the reason for ownership changes, recovery operations
 * and other exceptional ownership-related actions.
 *
 * The reason provides an auditable explanation of why an operation
 * was requested or initiated.
 */
export class PlatformOwnershipReason extends ValueObject<PlatformOwnershipReasonProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  private constructor(value: string) {
    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(value: string): PlatformOwnershipReason {
    const normalized = value.trim();

    PlatformOwnershipReason.assertValue(normalized);

    return new PlatformOwnershipReason(normalized);
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static assertValue(value: string): void {
    if (!value) {
      throw new Error('Platform Ownership reason cannot be empty.');
    }

    if (value.length > MAX_PLATFORM_OWNERSHIP_REASON_LENGTH) {
      throw new Error(
        `Platform Ownership reason cannot exceed ${MAX_PLATFORM_OWNERSHIP_REASON_LENGTH} characters.`,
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

export type { PlatformOwnershipReasonProps };
