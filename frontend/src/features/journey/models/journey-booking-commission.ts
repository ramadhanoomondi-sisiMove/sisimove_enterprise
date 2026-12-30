//src/features/journey/models/journey-booking-commission.ts
// -----------------------------------------------------------------------------
// Journey — Booking Commission
// -----------------------------------------------------------------------------
//
// Public-facing booking commission preview for a published Journey.
//
// Responsibilities:
// - expose the active booking commission rule applicable to the Journey;
// - expose the commission percentage;
// - expose the estimated commission amount;
// - expose the indicative total payable by the member.
//
// Important:
// This represents a commission preview, not an actual commission assessment.
// The authoritative commission amount is assessed by the Commercial domain
// when the member creates a booking.
// -----------------------------------------------------------------------------

export interface JourneyBookingCommission {
  /**
   * Public identifier of the active Commercial commission rule.
   */
  readonly commissionRulePublicId: string;

  /**
   * Booking commission percentage.
   *
   * Represented as a string to preserve decimal precision.
   * Example: "5.00".
   */
  readonly percentage: string;

  /**
   * Estimated commission amount in the specified currency.
   */
  readonly amount: number;

  /**
   * Indicative total payable by the member, including commission.
   */
  readonly totalAmount: number;

  /**
   * ISO 4217 currency code.
   *
   * Example: "KES".
   */
  readonly currency: string;
}