// -----------------------------------------------------------------------------
// Journey Booking — Total Amount
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface JourneyBookingTotalAmountProps {
  value: number;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const MIN_TOTAL_AMOUNT = 0;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the final monetary amount payable for a Journey Booking.
 *
 * The amount follows the integer monetary representation defined by the
 * Journey Booking domain and its persistence contract.
 *
 * Currency precision and conversion into Financial minor units are not
 * responsibilities of this value object.
 *
 * The amount must be a non-negative safe integer.
 */
export class JourneyBookingTotalAmount extends ValueObject<JourneyBookingTotalAmountProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: number) {
    JourneyBookingTotalAmount.assertAmount(value);

    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Accessors
  // ---------------------------------------------------------------------------

  /**
   * Returns the total amount in the Journey Booking domain representation.
   */
  public get value(): number {
    return this.props.value;
  }

  /**
   * Returns the total amount as a number.
   */
  public toNumber(): number {
    return this.props.value;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static assertAmount(value: number): void {
    if (!Number.isFinite(value)) {
      throw new Error('Journey Booking total amount must be a finite number.');
    }

    if (!Number.isSafeInteger(value)) {
      throw new Error('Journey Booking total amount must be a safe integer.');
    }

    if (value < MIN_TOTAL_AMOUNT) {
      throw new Error('Journey Booking total amount cannot be negative.');
    }
  }
}

// -----------------------------------------------------------------------------
// Exported Constants
// -----------------------------------------------------------------------------

export { MIN_TOTAL_AMOUNT as JOURNEY_BOOKING_MIN_TOTAL_AMOUNT };

// -----------------------------------------------------------------------------
// Exported Types
// -----------------------------------------------------------------------------

export type { JourneyBookingTotalAmountProps };
