// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-booking-operations.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Operations Model
//
// Responsibilities:
// - compose booking data for provider journey operations;
// - support booking collections and an optional selected booking detail;
// - expose derived booking counts for the operations interface;
// - maintain independent loading and error states.
//
// Architectural rules:
// - journeyPublicId identifies the Journey aggregate;
// - bookingPublicId identifies an individual Booking aggregate;
// - booking detail remains distinct from the booking collection model;
// - this is a frontend composition model, not a backend API response.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyBooking,
  ProviderJourneyBookingCollection,
} from './provider-journey-booking.model';

import type {
  ProviderJourneyBookingDetail,
} from './provider-journey-booking-detail.model';

import {
  JourneyBookingStatus,
} from './provider-journey-booking.enums';

// -----------------------------------------------------------------------------
// Section state
// -----------------------------------------------------------------------------

export type ProviderJourneyBookingSectionStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'empty'
  | 'error';

export interface ProviderJourneyBookingSectionState {
  status: ProviderJourneyBookingSectionStatus;
  error: string | undefined;
}

// -----------------------------------------------------------------------------
// Booking summary
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingOperationsSummary {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  expiredBookings: number;
  totalSeatsBooked: number;
}

// -----------------------------------------------------------------------------
// Booking operations
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingOperations {
  /**
   * Public identifier of the Journey aggregate.
   */
  journeyPublicId: string;

  /**
   * Booking collection for the Journey.
   */
  bookings: ProviderJourneyBookingCollection;

  /**
   * Fully loaded detail for the currently selected booking.
   *
   * Null when no booking detail is selected or loaded.
   */
  selectedBooking: ProviderJourneyBookingDetail | null;

  /**
   * Derived counts for the booking operations interface.
   */
  summary: ProviderJourneyBookingOperationsSummary;

  /**
   * Independent loading and error states.
   */
  sections: {
    bookings: ProviderJourneyBookingSectionState;
    selectedBooking: ProviderJourneyBookingSectionState;
    summary: ProviderJourneyBookingSectionState;
  };

  /**
   * Timestamp when this frontend composition was last refreshed.
   */
  lastRefreshedAt: Date | undefined;
}

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingOperationsIdentity {
  journeyPublicId: string;
  bookingPublicId: string | undefined;
}

// -----------------------------------------------------------------------------
// Collection
// -----------------------------------------------------------------------------

export type ProviderJourneyBookingOperationsCollection =
  ProviderJourneyBookingOperations[];

// -----------------------------------------------------------------------------
// Status helpers
// -----------------------------------------------------------------------------

export function isProviderJourneyBookingPending(
  booking: ProviderJourneyBooking,
): boolean {
  return booking.status === JourneyBookingStatus.PENDING;
}

export function isProviderJourneyBookingConfirmed(
  booking: ProviderJourneyBooking,
): boolean {
  return booking.status === JourneyBookingStatus.CONFIRMED;
}

export function isProviderJourneyBookingCancelled(
  booking: ProviderJourneyBooking,
): boolean {
  return booking.status === JourneyBookingStatus.CANCELLED;
}

export function isProviderJourneyBookingCompleted(
  booking: ProviderJourneyBooking,
): boolean {
  return booking.status === JourneyBookingStatus.COMPLETED;
}

export function isProviderJourneyBookingExpired(
  booking: ProviderJourneyBooking,
): boolean {
  return booking.status === JourneyBookingStatus.EXPIRED;
}

// -----------------------------------------------------------------------------
// Type guards
// -----------------------------------------------------------------------------

export function hasSelectedProviderJourneyBooking(
  operations: ProviderJourneyBookingOperations,
): operations is ProviderJourneyBookingOperations & {
  selectedBooking: ProviderJourneyBookingDetail;
} {
  return operations.selectedBooking !== null;
}