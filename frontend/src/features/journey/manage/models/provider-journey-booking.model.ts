// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-booking.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Model
//
// Responsibilities:
// - represent a booking associated with a provider journey;
// - model booking identity and lifecycle information;
// - represent snapshot, pricing, payment and cancellation components;
// - preserve the backend response structure;
// - keep booking detail composition in its dedicated model.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Booking
// -----------------------------------------------------------------------------

export interface ProviderJourneyBooking {
  // ===========================================================================
  // Identity
  // ===========================================================================

  readonly publicId: string;

  readonly journeyPublicId: string;

  readonly passengerPublicId: string;

  // ===========================================================================
  // Lifecycle
  // ===========================================================================

  readonly status: string;

  readonly seats: number;

  readonly confirmedAt: Date | undefined;

  readonly cancelledAt: Date | undefined;

  readonly completedAt: Date | undefined;

  readonly expiredAt: Date | undefined;

  readonly version: number;

  // ===========================================================================
  // Components
  // ===========================================================================

  readonly snapshot: ProviderJourneyBookingSnapshot | undefined;

  readonly pricing: ProviderJourneyBookingPricing | undefined;

  readonly payment: ProviderJourneyBookingPayment | undefined;

  readonly cancellation: ProviderJourneyBookingCancellation | undefined;

  // ===========================================================================
  // Audit
  // ===========================================================================

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Booking Snapshot
// -----------------------------------------------------------------------------

/**
 * Historical journey information captured for a booking.
 *
 * This snapshot is independent of subsequent journey changes.
 */
export interface ProviderJourneyBookingSnapshot {
  readonly publicId: string;

  readonly originName: string;

  readonly destinationName: string;

  readonly originCoordinates: ProviderJourneyBookingCoordinates;

  readonly destinationCoordinates: ProviderJourneyBookingCoordinates;

  readonly departureAt: Date;

  readonly arrivalAt: Date | undefined;

  readonly timezone: string;

  readonly vehicleMake: string | undefined;

  readonly vehicleModel: string | undefined;

  readonly vehicleYear: number | undefined;

  readonly vehicleColor: string | undefined;

  readonly vehicleRegistration: string | undefined;

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Coordinates
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingCoordinates {
  readonly latitude: number;

  readonly longitude: number;
}

// -----------------------------------------------------------------------------
// Booking Pricing
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingPricing {
  readonly publicId: string;

  readonly pricePerSeat: number;

  readonly seats: number;

  readonly subtotal: number;

  readonly discountAmount: number;

  readonly adjustmentAmount: number;

  readonly totalAmount: number;

  readonly currency: string;

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Booking Payment
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingPayment {
  readonly publicId: string;

  readonly status: string;

  readonly amount: number;

  readonly currency: string;

  readonly transactionPublicId: string | undefined;

  readonly authorizedAt: Date | undefined;

  readonly capturedAt: Date | undefined;

  readonly failedAt: Date | undefined;

  readonly refundedAt: Date | undefined;

  readonly failureReason: string | undefined;

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Booking Cancellation
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingCancellation {
  readonly publicId: string;

  readonly reason: string;

  readonly cancelledByPublicId: string | undefined;

  readonly reasonDescription: string | undefined;

  readonly cancelledAt: Date;

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Collection
// -----------------------------------------------------------------------------

export type ProviderJourneyBookingCollection =
  readonly ProviderJourneyBooking[];

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingIdentity {
  readonly publicId: string;

  readonly journeyPublicId: string;

  readonly passengerPublicId: string;
}