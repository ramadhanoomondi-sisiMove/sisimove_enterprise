
// -----------------------------------------------------------------------------
// Journey Booking Pricing Model
// -----------------------------------------------------------------------------
//
// Frontend representation of the pricing snapshot captured when a Journey
// Booking was created.
//
// Pricing is booking-owned historical data. It must not be recalculated from
// the current Journey pricing configuration after the booking exists.
//
// The provider fare and SisiMove booking commission are represented separately.
//
// The backend JourneyBooking aggregate remains authoritative for booking
// pricing, while the Commercial domain remains authoritative for commission
// assessment.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Commission Assessment
// -----------------------------------------------------------------------------

/**
 * Authoritative booking commission assessment captured when the booking
 * was created.
 *
 * This is an actual commission assessment, not the indicative commission
 * preview exposed by the Journey domain.
 *
 * Monetary values use the smallest currency unit.
 */
export interface JourneyBookingCommissionAssessment {
  /**
   * Public identity of the Commercial commission rule applied.
   */
  readonly commissionRulePublicId: string;

  /**
   * Commission percentage represented as a decimal string.
   *
   * Example: "5.00".
   */
  readonly percentage: string;

  /**
   * Actual commission assessed against the passenger.
   *
   * Represented in the smallest currency unit.
   */
  readonly amount: number;

  /**
   * ISO 4217 currency code.
   */
  readonly currency: string;
}

// -----------------------------------------------------------------------------
// Pricing Model
// -----------------------------------------------------------------------------

/**
 * Pricing information captured for a Journey Booking.
 *
 * Monetary values are represented as integers in the API model, following
 * the SisiMove monetary convention of using the smallest currency unit
 * (for example, KES cents) rather than floating-point currency values.
 *
 * `totalAmount` represents the provider fare after applicable pricing
 * adjustments, excluding the separately assessed booking commission.
 *
 * `commission` represents the additional SisiMove booking commission
 * charged to the passenger.
 *
 * The actual passenger payment amount is maintained by the payment model.
 */
export interface JourneyBookingPricing {
  /**
   * Public identity of the pricing snapshot.
   */
  readonly publicId: string;

  /**
   * Price charged per seat at booking time.
   */
  readonly pricePerSeat: number;

  /**
   * Number of seats booked.
   */
  readonly seats: number;

  /**
   * Seat price multiplied by booked seats.
   */
  readonly subtotal: number;

  /**
   * Discount applied to the booking.
   *
   * Zero when no discount applies.
   */
  readonly discountAmount: number;

  /**
   * Additional pricing adjustment.
   *
   * Positive values increase the provider fare.
   * Negative values decrease the provider fare.
   */
  readonly adjustmentAmount: number;

  /**
   * Final provider fare after applicable pricing adjustments.
   *
   * Excludes the separately assessed booking commission.
   */
  readonly totalAmount: number;

  /**
   * Authoritative booking commission assessment.
   *
   * Null when no commission was assessed or commission information
   * is unavailable for a historical booking.
   */
  readonly commission: JourneyBookingCommissionAssessment | null;

  /**
   * ISO 4217 currency code.
   *
   * SisiMove currently operates with KES, but the model intentionally
   * represents the API contract rather than hard-coding the currency.
   */
  readonly currency: string;

  /**
   * Pricing snapshot creation timestamp.
   */
  readonly createdAt: string;

  /**
   * Pricing snapshot last modification timestamp.
   */
  readonly updatedAt: string;
}
