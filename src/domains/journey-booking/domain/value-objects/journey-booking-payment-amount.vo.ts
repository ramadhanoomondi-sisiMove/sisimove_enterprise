// -----------------------------------------------------------------------------
// Journey Booking — Payment Amount
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface JourneyBookingPaymentAmountProps {
  value: number;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const MIN_PAYMENT_AMOUNT = 0;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the monetary amount payable for a Journey Booking.
 *
 * This value object preserves the integer monetary representation defined
 * by the Journey Booking domain and its persistence contract.
 *
 * Currency precision and conversion into Financial minor units are not
 * responsibilities of this value object.
 *
 * The amount must be a non-negative safe integer.
 */
export class JourneyBookingPaymentAmount extends ValueObject<JourneyBookingPaymentAmountProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: number) {
    JourneyBookingPaymentAmount.assertAmount(value);

    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Accessors
  // ---------------------------------------------------------------------------

  /**
   * Returns the payment amount in the Journey Booking domain representation.
   */
  public get value(): number {
    return this.props.value;
  }

  /**
   * Returns the payment amount as a number.
   */
  public toNumber(): number {
    return this.props.value;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private static assertAmount(value: number): void {
    if (!Number.isFinite(value)) {
      throw new Error(
        'Journey Booking payment amount must be a finite number.',
      );
    }

    if (!Number.isSafeInteger(value)) {
      throw new Error('Journey Booking payment amount must be a safe integer.');
    }

    if (value < MIN_PAYMENT_AMOUNT) {
      throw new Error('Journey Booking payment amount cannot be negative.');
    }
  }
}

// -----------------------------------------------------------------------------
// Exported Constants
// -----------------------------------------------------------------------------

export { MIN_PAYMENT_AMOUNT as JOURNEY_BOOKING_MIN_PAYMENT_AMOUNT };

// -----------------------------------------------------------------------------
// Exported Types
// -----------------------------------------------------------------------------

export type { JourneyBookingPaymentAmountProps };
