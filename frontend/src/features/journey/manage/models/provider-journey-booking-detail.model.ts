// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-booking-detail.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Detail Model
//
// Responsibilities:
// - represent the complete detailed booking response;
// - expose historical booking snapshot, pricing and payment information;
// - represent associated journey and provider information;
// - expose provider traveller and trust profile information;
// - represent journey activity counts;
// - preserve nullable fields from the backend application response.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Booking Detail Snapshot
// =============================================================================

export interface ProviderJourneyBookingDetailSnapshot {
  readonly publicId: string;

  readonly originName: string;
  readonly destinationName: string;

  readonly originCoordinates: {
    readonly latitude: number;
    readonly longitude: number;
  };

  readonly destinationCoordinates: {
    readonly latitude: number;
    readonly longitude: number;
  };

  readonly departureAt: Date;
  readonly arrivalAt: Date | null;
  readonly timezone: string;

  readonly vehicleMake: string | null;
  readonly vehicleModel: string | null;
  readonly vehicleYear: number | null;
  readonly vehicleColor: string | null;
  readonly vehicleRegistration: string | null;

  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// =============================================================================
// Booking Detail Pricing
// =============================================================================

export interface ProviderJourneyBookingDetailPricing {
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

// =============================================================================
// Booking Detail Payment
// =============================================================================

export interface ProviderJourneyBookingDetailPayment {
  readonly publicId: string;

  readonly status: string;
  readonly amount: number;
  readonly currency: string;

  readonly transactionPublicId: string | null;

  readonly authorizedAt: Date | null;
  readonly capturedAt: Date | null;
  readonly failedAt: Date | null;
  readonly refundedAt: Date | null;

  readonly failureReason: string | null;

  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// =============================================================================
// Booking Detail Cancellation
// =============================================================================

export interface ProviderJourneyBookingDetailCancellation {
  readonly publicId: string;

  readonly reason: string;
  readonly cancelledByPublicId: string | null;
  readonly reasonDescription: string | null;
  readonly cancelledAt: Date;

  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// =============================================================================
// Journey Detail Provider
// =============================================================================

export interface ProviderJourneyBookingDetailProvider {
  readonly traveller: {
    readonly publicId: string;
    readonly handle: string;
    readonly bio: string | null;

    readonly avatar: {
      readonly publicId: string;
    } | null;

    readonly countryCode: string;
  };

  readonly trust: {
    readonly verificationLevel: string;
    readonly ratingAverage: number;
    readonly ratingCount: number;
    readonly completedJourneys: number;

    readonly badges: readonly {
      readonly publicId: string;
      readonly type: string;
      readonly name: string;
      readonly description: string | null;

      readonly asset: {
        readonly publicId: string;
        readonly url: string;
        readonly alt: string;
      } | null;
    }[];
  };
}

// =============================================================================
// Journey Detail
// =============================================================================

export interface ProviderJourneyBookingDetailJourney {
  readonly publicId: string;
  readonly providerPublicId: string;

  readonly status: string;

  readonly publishedAt: Date | null;
  readonly startedAt: Date | null;
  readonly completionRequestedAt: Date | null;
  readonly completedAt: Date | null;
  readonly cancelledAt: Date | null;
  readonly expiredAt: Date | null;

  readonly version: number;

  readonly provider: ProviderJourneyBookingDetailProvider | null;
}

// =============================================================================
// Booking Detail
// =============================================================================

export interface ProviderJourneyBookingDetail {
  readonly publicId: string;
  readonly journeyPublicId: string;
  readonly passengerPublicId: string;

  readonly status: string;
  readonly seats: number;

  readonly confirmedAt: Date | null;
  readonly cancelledAt: Date | null;
  readonly completedAt: Date | null;
  readonly expiredAt: Date | null;

  readonly journey: ProviderJourneyBookingDetailJourney | null;

  readonly snapshot: ProviderJourneyBookingDetailSnapshot | null;
  readonly pricing: ProviderJourneyBookingDetailPricing | null;
  readonly payment: ProviderJourneyBookingDetailPayment | null;
  readonly cancellation: ProviderJourneyBookingDetailCancellation | null;

  readonly version: number;

  readonly createdAt: Date;
  readonly updatedAt: Date;
}

// =============================================================================
// Journey Booking Activity Summary
// =============================================================================

export interface ProviderJourneyBookingActivitySummary {
  /**
   * Total bookings associated with the journey.
   */
  readonly associatedBookingsCount: number;

  /**
   * Total participants recorded in the Journey Boarding aggregate.
   */
  readonly participantsCount: number;

  /**
   * Total visible messages across the journey's conversations.
   */
  readonly messagesCount: number;

  /**
   * Unread messages for the authenticated passenger.
   */
  readonly unreadMessagesCount: number;
}

// =============================================================================
// Journey Booking Detail Response
// =============================================================================

export interface ProviderJourneyBookingDetailResponse {
  readonly booking: ProviderJourneyBookingDetail;

  /**
   * Null when the activity summary is not applicable.
   */
  readonly activitySummary: ProviderJourneyBookingActivitySummary | null;
}

// =============================================================================
// Collection
// =============================================================================

export type ProviderJourneyBookingDetailCollection =
  readonly ProviderJourneyBookingDetailResponse[];

// =============================================================================
// Identity
// =============================================================================

export interface ProviderJourneyBookingDetailIdentity {
  readonly bookingPublicId: string;
}