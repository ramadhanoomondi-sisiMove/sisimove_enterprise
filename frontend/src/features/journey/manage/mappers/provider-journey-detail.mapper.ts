
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey-detail.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Detail Mapper
//
// Responsibilities:
// - map the authenticated MyJourneyResponse into ProviderJourneyDetail;
// - preserve the exact MyJourneyResponse structure;
// - normalize serialized dates;
// - preserve nullable nested resources;
// - retain separate Booking, Boarding, Completion, Settlement,
//   Messaging, and Support domain boundaries.
//
// Architectural rules:
// - publicId identifies the Journey;
// - boarding.publicId identifies the Boarding aggregate;
// - booking.publicId identifies an individual Booking aggregate;
// - this mapper performs no API calls, authorization, or repository access.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyDetail,
} from '../models/provider-journey-detail.model';

import {
  JourneyStatus,
  JourneyWaypointType,
  JourneySmokingPolicy,
  JourneyPetsPolicy,
  JourneyLuggagePolicy,
  JourneyConversationPreference,
  JourneyMusicPreference,
  JourneyAssetType,
} from '../models/journey-management.enums';

import type {
  ProviderJourneyBoarding,
} from '../models/provider-journey-boarding.model';

// =============================================================================
// Booking Contract
// =============================================================================

/**
 * Reuse the booking contract exposed by ProviderJourneyDetail.
 *
 * Booking remains an independent aggregate.
 * Its public identifier must not be confused with the Journey publicId.
 */
type JourneyBookingResponse =
  ProviderJourneyDetail['bookings'][number];

// =============================================================================
// REST Response Contracts
// =============================================================================

type DateValue = Date | string;

interface MyJourneyResponse {
  publicId: string;
  status: string;

  publishedAt: DateValue | null;
  startedAt: DateValue | null;
  completionRequestedAt: DateValue | null;
  completedAt: DateValue | null;
  cancelledAt: DateValue | null;
  expiredAt: DateValue | null;

  createdAt: DateValue;
  updatedAt: DateValue;

  route: MyJourneyRouteResponse | null;
  schedule: MyJourneyScheduleResponse | null;
  vehicle: MyJourneyVehicleResponse | null;
  capacity: MyJourneyCapacityResponse | null;
  pricing: MyJourneyPricingResponse | null;
  preferences: MyJourneyPreferencesResponse | null;

  assets: readonly MyJourneyAssetResponse[];

  bookings: readonly JourneyBookingResponse[];

  boarding: ProviderJourneyBoarding | null;

  completion: ProviderJourneyDetail['completion'];
  settlement: ProviderJourneyDetail['settlement'];

  conversations: ProviderJourneyDetail['conversations'];
  unreadMessagesCount: number;

  supportCases: ProviderJourneyDetail['supportCases'];
}

interface MyJourneyRouteResponse {
  origin: MyJourneyLocationResponse;
  destination: MyJourneyLocationResponse;
  waypoints: readonly MyJourneyWaypointResponse[];
}

interface MyJourneyLocationResponse {
  name: string;
  latitude: number;
  longitude: number;
}

interface MyJourneyWaypointResponse {
  publicId: string;
  type: string;
  sequence: number;
  name: string;
  latitude: number;
  longitude: number;
  pickupAllowed: boolean;
  dropoffAllowed: boolean;
}

interface MyJourneyScheduleResponse {
  publicId: string;
  departureAt: DateValue;
  arrivalAt: DateValue | null;
  timezone: string;
}

interface MyJourneyAssetReferenceResponse {
  publicId: string;
  url: string;
}

interface MyJourneyVehicleResponse {
  publicId: string;
  make: string;
  model: string;
  year: number | null;
  color: string | null;
  registration: string | null;
  assetPublicId: string | null;
  asset: MyJourneyAssetReferenceResponse | null;
}

interface MyJourneyCapacityResponse {
  publicId: string;
  totalSeats: number;
  bookedSeats: number;
  availableSeats: number;
}

interface MyJourneyPricingResponse {
  publicId: string;
  amount: number;
  currency: string;
}

interface MyJourneyPreferencesResponse {
  publicId: string;
  smoking: string;
  pets: string;
  luggage: string;
  conversation: string;
  music: string;
}

interface MyJourneyAssetResponse {
  publicId: string;
  assetPublicId: string;
  type: string;
  sortOrder: number;
}

// =============================================================================
// Date Mapping
// =============================================================================

function toDate(value: DateValue): Date {
  return value instanceof Date ? value : new Date(value);
}

function toNullableDate(value: DateValue | null): Date | null {
  return value === null ? null : toDate(value);
}

// =============================================================================
// Enum Mapping
// =============================================================================

function mapJourneyStatus(value: string): JourneyStatus {
  return value as JourneyStatus;
}

function mapWaypointType(value: string): JourneyWaypointType {
  return value as JourneyWaypointType;
}

function mapSmokingPolicy(value: string): JourneySmokingPolicy {
  return value as JourneySmokingPolicy;
}

function mapPetsPolicy(value: string): JourneyPetsPolicy {
  return value as JourneyPetsPolicy;
}

function mapLuggagePolicy(value: string): JourneyLuggagePolicy {
  return value as JourneyLuggagePolicy;
}

function mapConversationPreference(
  value: string,
): JourneyConversationPreference {
  return value as JourneyConversationPreference;
}

function mapMusicPreference(value: string): JourneyMusicPreference {
  return value as JourneyMusicPreference;
}

function mapAssetType(value: string): JourneyAssetType {
  return value as JourneyAssetType;
}

// =============================================================================
// Route Mapping
// =============================================================================

function mapRoute(
  response: MyJourneyRouteResponse,
): ProviderJourneyDetail['route'] {
  return {
    origin: {
      name: response.origin.name,
      latitude: response.origin.latitude,
      longitude: response.origin.longitude,
    },

    destination: {
      name: response.destination.name,
      latitude: response.destination.latitude,
      longitude: response.destination.longitude,
    },

    waypoints: response.waypoints.map((waypoint) => ({
      publicId: waypoint.publicId,
      type: mapWaypointType(waypoint.type),
      sequence: waypoint.sequence,
      name: waypoint.name,
      latitude: waypoint.latitude,
      longitude: waypoint.longitude,
      pickupAllowed: waypoint.pickupAllowed,
      dropoffAllowed: waypoint.dropoffAllowed,
    })),
  };
}

// =============================================================================
// Schedule Mapping
// =============================================================================

function mapSchedule(
  response: MyJourneyScheduleResponse,
): NonNullable<ProviderJourneyDetail['schedule']> {
  return {
    publicId: response.publicId,
    departureAt: toDate(response.departureAt),
    arrivalAt: toNullableDate(response.arrivalAt),
    timezone: response.timezone,
  };
}

// =============================================================================
// Vehicle Mapping
// =============================================================================

function mapVehicle(
  response: MyJourneyVehicleResponse,
): NonNullable<ProviderJourneyDetail['vehicle']> {
  return {
    publicId: response.publicId,
    make: response.make,
    model: response.model,
    year: response.year,
    color: response.color,
    registration: response.registration,
    assetPublicId: response.assetPublicId,
    asset: response.asset,
  };
}

// =============================================================================
// Capacity Mapping
// =============================================================================

function mapCapacity(
  response: MyJourneyCapacityResponse,
): NonNullable<ProviderJourneyDetail['capacity']> {
  return {
    publicId: response.publicId,
    totalSeats: response.totalSeats,
    bookedSeats: response.bookedSeats,
    availableSeats: response.availableSeats,
  };
}

// =============================================================================
// Pricing Mapping
// =============================================================================

function mapPricing(
  response: MyJourneyPricingResponse,
): NonNullable<ProviderJourneyDetail['pricing']> {
  return {
    publicId: response.publicId,
    amount: response.amount,
    currency: response.currency,
  };
}

// =============================================================================
// Preferences Mapping
// =============================================================================

function mapPreferences(
  response: MyJourneyPreferencesResponse,
): NonNullable<ProviderJourneyDetail['preferences']> {
  return {
    publicId: response.publicId,
    smoking: mapSmokingPolicy(response.smoking),
    pets: mapPetsPolicy(response.pets),
    luggage: mapLuggagePolicy(response.luggage),
    conversation: mapConversationPreference(response.conversation),
    music: mapMusicPreference(response.music),
  };
}

// =============================================================================
// Asset Mapping
// =============================================================================

function mapAsset(
  response: MyJourneyAssetResponse,
): ProviderJourneyDetail['assets'][number] {
  return {
    publicId: response.publicId,
    assetPublicId: response.assetPublicId,
    type: mapAssetType(response.type),
    sortOrder: response.sortOrder,
  };
}

// =============================================================================
// Provider Journey Detail Mapper
// =============================================================================

export class ProviderJourneyDetailMapper {
  // ===========================================================================
  // Single Response
  // ===========================================================================

  static fromResponse(
    response: MyJourneyResponse,
  ): ProviderJourneyDetail {
    return {
      // -----------------------------------------------------------------------
      // Journey Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,

      // -----------------------------------------------------------------------
      // Journey Lifecycle
      // -----------------------------------------------------------------------

      status: mapJourneyStatus(response.status),

      publishedAt: toNullableDate(response.publishedAt),
      startedAt: toNullableDate(response.startedAt),

      completionRequestedAt: toNullableDate(
        response.completionRequestedAt,
      ),

      completedAt: toNullableDate(response.completedAt),
      cancelledAt: toNullableDate(response.cancelledAt),
      expiredAt: toNullableDate(response.expiredAt),

      createdAt: toDate(response.createdAt),
      updatedAt: toDate(response.updatedAt),

      // -----------------------------------------------------------------------
      // Journey Configuration
      // -----------------------------------------------------------------------

      route: response.route
        ? mapRoute(response.route)
        : null,

      schedule: response.schedule
        ? mapSchedule(response.schedule)
        : null,

      vehicle: response.vehicle
        ? mapVehicle(response.vehicle)
        : null,

      capacity: response.capacity
        ? mapCapacity(response.capacity)
        : null,

      pricing: response.pricing
        ? mapPricing(response.pricing)
        : null,

      preferences: response.preferences
        ? mapPreferences(response.preferences)
        : null,

      assets: response.assets.map(mapAsset),

      // -----------------------------------------------------------------------
      // Booking Domain
      // -----------------------------------------------------------------------

      bookings: response.bookings,

      // -----------------------------------------------------------------------
      // Boarding Domain
      // -----------------------------------------------------------------------

      boarding: response.boarding,

      // -----------------------------------------------------------------------
      // Completion Domain
      // -----------------------------------------------------------------------

      completion: response.completion,

      // -----------------------------------------------------------------------
      // Settlement Domain
      // -----------------------------------------------------------------------

      settlement: response.settlement,

      // -----------------------------------------------------------------------
      // Messaging Domain
      // -----------------------------------------------------------------------

      conversations: response.conversations,

      unreadMessagesCount: response.unreadMessagesCount,

      // -----------------------------------------------------------------------
      // Support Domain
      // -----------------------------------------------------------------------

      supportCases: response.supportCases,
    };
  }

  // ===========================================================================
  // Collection
  // ===========================================================================

  static fromResponses(
    responses: readonly MyJourneyResponse[],
  ): ProviderJourneyDetail[] {
    return responses.map((response) =>
      this.fromResponse(response),
    );
  }
}
