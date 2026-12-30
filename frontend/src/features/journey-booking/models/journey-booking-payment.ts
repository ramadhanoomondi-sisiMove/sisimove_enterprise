
// -----------------------------------------------------------------------------
// Journey Booking Payment Model
// -----------------------------------------------------------------------------
//
// Frontend representation of the payment state associated with a Journey
// Booking.
//
// The Journey Booking owns the payment state snapshot/reference, while actual
// payment processing remains outside the Journey Booking domain.
//
// Financial responsibilities:
//
// - Journey Booking Pricing represents the historical provider fare.
// - Booking Commission Assessment represents SisiMove's assessed commission.
// - Journey Booking Payment represents the actual passenger payment amount.
//
// The payment amount includes the booking commission where applicable.
//
// IMPORTANT:
//
// - Payment status is server-authoritative.
// - The frontend must not perform payment lifecycle transitions locally.
// - The frontend must not recalculate payment amounts from pricing components.
// - Cross-domain transaction references remain opaque.
// -----------------------------------------------------------------------------

import type { JourneyBookingPaymentStatus } from './journey-booking-payment-status';

// -----------------------------------------------------------------------------
// Model
// -----------------------------------------------------------------------------

/**
 * Payment state associated with a Journey Booking.
 *
 * The amount represents the actual amount associated with the passenger's
 * payment, including booking commission where applicable.
 *
 * Monetary values are represented in the smallest currency unit.
 */
export interface JourneyBookingPayment {
  /**
   * Public identity of the booking payment entity.
   */
  readonly publicId: string;

  /**
   * Current payment lifecycle status.
   */
  readonly status: JourneyBookingPaymentStatus;

  /**
   * Actual passenger payment amount.
   *
   * Includes the assessed booking commission where applicable.
   *
   * Represented in the smallest currency unit.
   */
  readonly amount: number;

  /**
   * Currency of the payment.
   *
   * ISO 4217 currency code.
   */
  readonly currency: string;

  /**
   * Public identity of the corresponding transaction in the
   * Payment/Transaction domain.
   *
   * This is an opaque cross-domain reference.
   */
  readonly transactionPublicId?: string;

  /**
   * Timestamp at which the payment was authorized.
   */
  readonly authorizedAt?: string;

  /**
   * Timestamp at which the payment was captured.
   */
  readonly capturedAt?: string;

  /**
   * Timestamp at which the payment failed.
   */
  readonly failedAt?: string;

  /**
   * Timestamp at which the payment was refunded.
   */
  readonly refundedAt?: string;

  /**
   * Machine-readable or domain-defined failure reason.
   *
   * The frontend should display this through an appropriate presentation
   * mapping rather than assuming a particular human-readable message.
   */
  readonly failureReason?: string;

  /**
   * Payment entity creation timestamp.
   */
  readonly createdAt: string;

  /**
   * Payment entity last modification timestamp.
   */
  readonly updatedAt: string;
}
