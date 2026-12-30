
// -----------------------------------------------------------------------------
// SisiMove — Journey Booking Model
// -----------------------------------------------------------------------------
//
// Frontend/application representation of a Journey Booking aggregate.
//
// The backend JourneyBookingAggregate is the authoritative owner of booking
// lifecycle behavior, invariants, and state transitions.
//
// This frontend model is intentionally a transport/application representation.
// It does not reproduce the backend aggregate, domain methods, value objects,
// or lifecycle logic.
//
// Cross-domain references such as journeyPublicId and passengerPublicId remain
// opaque public identifiers.
//
// IMPORTANT:
//
// - Booking lifecycle state is backend-authoritative.
// - Snapshot, pricing, payment, and cancellation are booking-owned records.
// - Historical snapshot and pricing data must not be reconstructed from the
//   current Journey.
// - Commission assessment is represented within the pricing model.
// - The frontend must not independently calculate payment amounts or commission.
// - Activity counts are supplied by the backend.
// - The frontend does not manage aggregate version increments.
// -----------------------------------------------------------------------------

import type { JourneyBookingCancellation } from './journey-booking-cancellation';
import type { JourneyBookingPayment } from './journey-booking-payment';
import type { JourneyBookingPricing } from './journey-booking-pricing';
import type { JourneyBookingSnapshot } from './journey-booking-snapshot';
import type { JourneyBookingStatus } from './journey-booking-status';

// -----------------------------------------------------------------------------
// Activity Summary
// -----------------------------------------------------------------------------

/**
 * Backend-provided activity counts associated with a Journey Booking.
 *
 * Messaging and participant information belongs to the Journey context.
 * The frontend consumes these values and does not calculate them locally.
 */
export interface JourneyBookingActivitySummary {
  /**
   * Number of bookings associated with the same Journey.
   */
  readonly associatedBookingsCount: number;

  /**
   * Number of participants associated with the Journey Boarding.
   */
  readonly participantsCount: number;

  /**
   * Number of visible messages associated with the Journey.
   */
  readonly messagesCount: number;

  /**
   * Number of unread incoming messages for the authenticated passenger.
   */
  readonly unreadMessagesCount: number;
}

// -----------------------------------------------------------------------------
// Model
// -----------------------------------------------------------------------------

/**
 * Journey Booking application model.
 *
 * A booking represents a passenger's reservation against a Journey.
 *
 * The model contains the booking root state together with the booking-owned
 * snapshot, pricing, payment, and cancellation information returned by the
 * backend.
 */
export interface JourneyBooking {
  /**
   * Public identity of the Journey Booking.
   */
  readonly publicId: string;

  /**
   * Public identity of the Journey being booked.
   *
   * This is an opaque cross-domain reference.
   */
  readonly journeyPublicId: string;

  /**
   * Public identity of the passenger associated with the booking.
   *
   * This is an opaque cross-domain identity reference.
   */
  readonly passengerPublicId: string;

  /**
   * Current booking lifecycle status.
   */
  readonly status: JourneyBookingStatus;

  /**
   * Number of seats reserved by the booking.
   */
  readonly seats: number;

  /**
   * Historical Journey information captured when the booking was created.
   *
   * Absent when the backend response does not include the snapshot.
   */
  readonly snapshot?: JourneyBookingSnapshot;

  /**
   * Historical pricing information captured for the booking.
   *
   * Includes the persisted commission assessment when exposed by the backend
   * pricing response contract.
   */
  readonly pricing?: JourneyBookingPricing;

  /**
   * Payment state associated with the booking.
   *
   * The payment amount and lifecycle status are backend-authoritative.
   */
  readonly payment?: JourneyBookingPayment;

  /**
   * Cancellation information when the booking has been cancelled.
   */
  readonly cancellation?: JourneyBookingCancellation;

  /**
   * Activity summary supplied by the backend for this booking's Journey.
   *
   * Null indicates that the backend explicitly returned no activity summary.
   * Undefined indicates that the response omitted this property.
   */
  readonly activitySummary?: JourneyBookingActivitySummary | null;

  /**
   * Number of unread incoming messages associated with this Journey.
   *
   * Convenience field for UI consumers that need only the unread count.
   * When both this field and activitySummary are provided, their values
   * should agree.
   *
   * The frontend must not independently calculate this count.
   */
  readonly unreadMessagesCount?: number;

  /**
   * Timestamp at which the booking was confirmed.
   */
  readonly confirmedAt?: string;

  /**
   * Timestamp at which the booking was cancelled.
   */
  readonly cancelledAt?: string;

  /**
   * Timestamp at which the booking was completed.
   */
  readonly completedAt?: string;

  /**
   * Timestamp at which the booking expired.
   */
  readonly expiredAt?: string;

  /**
   * Backend aggregate version.
   *
   * This value is exposed for concurrency/version awareness. The frontend
   * does not increment or otherwise manage it.
   */
  readonly version: number;

  /**
   * Booking creation timestamp.
   */
  readonly createdAt: string;

  /**
   * Booking last modification timestamp.
   */
  readonly updatedAt: string;
}
