// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-detail.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Detail Model
//
// Responsibilities:
// - represent the enriched authenticated provider Journey response;
// - preserve the backend MyJourneyResponse contract;
// - model Journey route, schedule, vehicle, capacity, pricing and preferences;
// - include operational domain sections without merging their responsibilities.
//
// Dependencies:
// - journey-management.enums.ts
// - provider-journey.model.ts
//
// Notes:
// - Booking, Boarding, Completion, Settlement, Messaging and Support remain
//   separate domain boundaries.
// - Their temporary response contracts will be replaced with imports from
//   their dedicated model files as those files are generated.
// - The backend response uses Date values for date-time fields.
//
// -----------------------------------------------------------------------------

import type {
  JourneyStatus,
  JourneyWaypointType,
  JourneySmokingPolicy,
  JourneyPetsPolicy,
  JourneyLuggagePolicy,
  JourneyConversationPreference,
  JourneyMusicPreference,
  JourneyAssetType,
} from './journey-management.enums';

import type {
  ProviderJourney,
} from './provider-journey.model';

// -----------------------------------------------------------------------------
// Provider Journey Detail
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetail {
  readonly publicId: string;

  readonly status: JourneyStatus;

  readonly publishedAt: Date | null;
  readonly startedAt: Date | null;
  readonly completionRequestedAt: Date | null;
  readonly completedAt: Date | null;
  readonly cancelledAt: Date | null;
  readonly expiredAt: Date | null;

  readonly createdAt: Date;
  readonly updatedAt: Date;

  readonly route: ProviderJourneyDetailRoute | null;
  readonly schedule: ProviderJourneyDetailSchedule | null;
  readonly vehicle: ProviderJourneyDetailVehicle | null;
  readonly capacity: ProviderJourneyDetailCapacity | null;
  readonly pricing: ProviderJourneyDetailPricing | null;
  readonly preferences: ProviderJourneyDetailPreferences | null;

  readonly assets: readonly ProviderJourneyDetailAsset[];

  readonly bookings: readonly ProviderJourneyBookingSummary[];

  readonly boarding: ProviderJourneyBoardingSummary | null;

  readonly completion: ProviderJourneyCompletionSummary | null;

  readonly settlement: ProviderJourneySettlementSummary | null;

  readonly conversations: readonly ProviderJourneyConversationSummary[];

  readonly unreadMessagesCount: number;

  readonly supportCases: readonly ProviderJourneySupportCaseSummary[];
}

// -----------------------------------------------------------------------------
// Route
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailRoute {
  readonly origin: ProviderJourneyDetailLocation;
  readonly destination: ProviderJourneyDetailLocation;
  readonly waypoints: readonly ProviderJourneyDetailWaypoint[];
}

export interface ProviderJourneyDetailLocation {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
}

export interface ProviderJourneyDetailWaypoint {
  readonly publicId: string;
  readonly type: JourneyWaypointType;
  readonly sequence: number;
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly pickupAllowed: boolean;
  readonly dropoffAllowed: boolean;
}

// -----------------------------------------------------------------------------
// Schedule
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailSchedule {
  readonly publicId: string;
  readonly departureAt: Date;
  readonly arrivalAt: Date | null;
  readonly timezone: string;
}

// -----------------------------------------------------------------------------
// Vehicle
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailAssetReference {
  readonly publicId: string;
  readonly url: string;
}

export interface ProviderJourneyDetailVehicle {
  readonly publicId: string;

  readonly make: string;
  readonly model: string;
  readonly year: number | null;
  readonly color: string | null;
  readonly registration: string | null;

  readonly assetPublicId: string | null;
  readonly asset: ProviderJourneyDetailAssetReference | null;
}

// -----------------------------------------------------------------------------
// Capacity
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailCapacity {
  readonly publicId: string;
  readonly totalSeats: number;
  readonly bookedSeats: number;
  readonly availableSeats: number;
}

// -----------------------------------------------------------------------------
// Pricing
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailPricing {
  readonly publicId: string;
  readonly amount: number;
  readonly currency: string;
}

// -----------------------------------------------------------------------------
// Preferences
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailPreferences {
  readonly publicId: string;

  readonly smoking: JourneySmokingPolicy;
  readonly pets: JourneyPetsPolicy;
  readonly luggage: JourneyLuggagePolicy;
  readonly conversation: JourneyConversationPreference;
  readonly music: JourneyMusicPreference;
}

// -----------------------------------------------------------------------------
// Journey Assets
// -----------------------------------------------------------------------------

export interface ProviderJourneyDetailAsset {
  readonly publicId: string;
  readonly assetPublicId: string;
  readonly type: JourneyAssetType;
  readonly sortOrder: number;
}

// -----------------------------------------------------------------------------
// Operational Domain Response Contracts
//
// These are intentionally minimal structural contracts at this stage.
// Dedicated model files will own their complete response definitions.
// -----------------------------------------------------------------------------

export interface ProviderJourneyBookingSummary {
  readonly publicId: string;
}

export interface ProviderJourneyBoardingSummary {
  readonly publicId: string;
}

export interface ProviderJourneyCompletionSummary {
  readonly publicId: string;
}

export interface ProviderJourneySettlementSummary {
  readonly publicId: string;
}

export interface ProviderJourneyConversationSummary {
  readonly publicId: string;
}

export interface ProviderJourneySupportCaseSummary {
  readonly publicId: string;
}

// -----------------------------------------------------------------------------
// Collection Response
// -----------------------------------------------------------------------------

export type ProviderJourneyDetailCollection =
  readonly ProviderJourneyDetail[];

// -----------------------------------------------------------------------------
// Base Journey Compatibility
//
// A detail response is a separate backend representation. This helper type
// documents the relationship without claiming that the two response shapes
// are interchangeable.
// -----------------------------------------------------------------------------

export type ProviderJourneyDetailIdentity = Pick<
  ProviderJourney,
  'publicId' | 'providerPublicId'
>;