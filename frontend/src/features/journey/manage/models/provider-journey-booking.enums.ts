// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-booking.enums.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Enums
//
// Responsibilities:
// - define Journey Booking lifecycle statuses;
// - define booking cancellation reasons;
// - define booking payment statuses;
// - provide strongly typed values for booking UI and business logic.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Journey Booking Status
// =============================================================================

export const JourneyBookingStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
  COMPLETED: 'COMPLETED',
  EXPIRED: 'EXPIRED',
} as const;

export type JourneyBookingStatus =
  (typeof JourneyBookingStatus)[keyof typeof JourneyBookingStatus];

// =============================================================================
// Journey Booking Cancellation Reason
// =============================================================================

export const JourneyBookingCancellationReason = {
  PASSENGER_REQUEST: 'PASSENGER_REQUEST',
  PROVIDER_REQUEST: 'PROVIDER_REQUEST',
  JOURNEY_CANCELLED: 'JOURNEY_CANCELLED',
  NO_SHOW: 'NO_SHOW',
  SYSTEM: 'SYSTEM',
  OTHER: 'OTHER',
} as const;

export type JourneyBookingCancellationReason =
  (typeof JourneyBookingCancellationReason)[keyof typeof JourneyBookingCancellationReason];

// =============================================================================
// Journey Booking Payment Status
// =============================================================================

export const JourneyBookingPaymentStatus = {
  PENDING: 'PENDING',
  AUTHORIZED: 'AUTHORIZED',
  CAPTURED: 'CAPTURED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
} as const;

export type JourneyBookingPaymentStatus =
  (typeof JourneyBookingPaymentStatus)[keyof typeof JourneyBookingPaymentStatus];

// =============================================================================
// Type Guards
// =============================================================================

export function isJourneyBookingStatus(
  value: string,
): value is JourneyBookingStatus {
  return Object.values(JourneyBookingStatus).some(
    (status) => status === value,
  );
}

export function isJourneyBookingCancellationReason(
  value: string,
): value is JourneyBookingCancellationReason {
  return Object.values(JourneyBookingCancellationReason).some(
    (reason) => reason === value,
  );
}

export function isJourneyBookingPaymentStatus(
  value: string,
): value is JourneyBookingPaymentStatus {
  return Object.values(JourneyBookingPaymentStatus).some(
    (status) => status === value,
  );
}