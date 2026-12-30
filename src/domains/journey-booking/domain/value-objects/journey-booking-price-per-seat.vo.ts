// -----------------------------------------------------------------------------
// Journey Booking — Price Per Seat
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { ValueObject } from '../../../../foundation/kernel/domain/value-object';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

interface JourneyBookingPricePerSeatProps {
  value: number;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const MIN_PRICE_PER_SEAT = 0;

// -----------------------------------------------------------------------------
// Value Object
// -----------------------------------------------------------------------------

/**
 * Represents the price charged for one booked seat.
 *
 * The amount follows the integer monetary representation defined by the
 * Journey Booking pricing and persistence contracts.
 *
 * This value object does not perform currency conversion or define
 * currency-specific minor-unit precision.
 *
 * Conversion into Financial minor units belongs at the integration
 * boundary between Journey Booking and Financial.
 *
 * The amount must be a non-negative safe integer.
 */
export class JourneyBookingPricePerSeat extends ValueObject<JourneyBookingPricePerSeatProps> {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(value: number) {
    JourneyBookingPricePerSeat.assertAmount(value);

    super({ value });
  }

  // ---------------------------------------------------------------------------
  // Accessors
  // ---------------------------------------------------------------------------

  /**
   * Returns the seat price in the Journey Booking domain representation.
   */
  public get value(): number {
    return this.props.value;
  }

  /**
   * Returns the seat price as a number.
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
        'Journey Booking price per seat must be a finite number.',
      );
    }

    if (!Number.isSafeInteger(value)) {
      throw new Error('Journey Booking price per seat must be a safe integer.');
    }

    if (value < MIN_PRICE_PER_SEAT) {
      throw new Error('Journey Booking price per seat cannot be negative.');
    }
  }
}

// -----------------------------------------------------------------------------
// Exported Constants
// -----------------------------------------------------------------------------

export { MIN_PRICE_PER_SEAT as JOURNEY_BOOKING_MIN_PRICE_PER_SEAT };

// -----------------------------------------------------------------------------
// Exported Types
// -----------------------------------------------------------------------------

export type { JourneyBookingPricePerSeatProps };
