// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Mapper
//
// Responsibilities:
// - map the Journey REST response into the frontend ProviderJourney model;
// - preserve nullable nested response objects;
// - normalize serialized date values into Date instances;
// - exclude internal persistence identifiers from the frontend model;
// - keep backend response mapping separate from UI presentation logic.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourney,
  ProviderJourneyCorridor,
  ProviderJourneyWaypoint,
  ProviderJourneySchedule,
  ProviderJourneyVehicle,
  ProviderJourneyCapacity,
  ProviderJourneyPricing,
  ProviderJourneyPreferences,
  ProviderJourneyAsset,
} from '../models/provider-journey.model';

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

// =============================================================================
// REST Response Contracts
// =============================================================================

type DateValue = Date | string;

interface JourneyResponse {
  publicId: string;
  providerPublicId: string;
  status: string;

  publishedAt: DateValue | null;
  startedAt: DateValue | null;
  completionRequestedAt: DateValue | null;
  completedAt: DateValue | null;
  cancelledAt: DateValue | null;
  expiredAt: DateValue | null;

  version: number;

  corridor: JourneyCorridorResponse | null;
  schedule: JourneyScheduleResponse | null;
  vehicle: JourneyVehicleResponse | null;
  capacity: JourneyCapacityResponse | null;
  pricing: JourneyPricingResponse | null;
  preferences: JourneyPreferencesResponse | null;

  assets: JourneyAssetResponse[];

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyCorridorResponse {
  publicId: string;

  originName: string;
  destinationName: string;

  originLatitude: number;
  originLongitude: number;

  destinationLatitude: number;
  destinationLongitude: number;

  corridorKey: string | null;

  waypoints: JourneyWaypointResponse[];

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyWaypointResponse {
  publicId: string;
  type: string;
  sequence: number;
  name: string;

  latitude: number;
  longitude: number;

  pickupAllowed: boolean;
  dropoffAllowed: boolean;

  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyScheduleResponse {
  publicId: string;
  departureAt: DateValue;
  arrivalAt: DateValue | null;
  timezone: string;
  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyVehicleResponse {
  publicId: string;
  make: string;
  model: string;
  year: number | null;
  color: string | null;
  registration: string | null;
  assetPublicId: string | null;
  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyCapacityResponse {
  publicId: string;
  totalSeats: number;
  bookedSeats: number;
  availableSeats: number;
  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyPricingResponse {
  publicId: string;
  amount: number;
  currency: string;
  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyPreferencesResponse {
  publicId: string;
  smoking: string;
  pets: string;
  luggage: string;
  conversation: string;
  music: string;
  createdAt: DateValue;
  updatedAt: DateValue;
}

interface JourneyAssetResponse {
  publicId: string;
  assetPublicId: string;
  type: string;
  sortOrder: number;
  createdAt: DateValue;
  updatedAt: DateValue;
}

// =============================================================================
// Date Mapping
// =============================================================================

function toDate(value: DateValue): Date {
  return value instanceof Date ? value : new Date(value);
}

function toNullableDate(
  value: DateValue | null,
): Date | null {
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
// Nested Mappers
// =============================================================================

function mapWaypoint(
  response: JourneyWaypointResponse,
): ProviderJourneyWaypoint {
  return {
    publicId: response.publicId,
    type: mapWaypointType(response.type),
    sequence: response.sequence,
    name: response.name,

    latitude: response.latitude,
    longitude: response.longitude,

    pickupAllowed: response.pickupAllowed,
    dropoffAllowed: response.dropoffAllowed,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapCorridor(
  response: JourneyCorridorResponse,
): ProviderJourneyCorridor {
  return {
    publicId: response.publicId,

    originName: response.originName,
    destinationName: response.destinationName,

    originLatitude: response.originLatitude,
    originLongitude: response.originLongitude,

    destinationLatitude: response.destinationLatitude,
    destinationLongitude: response.destinationLongitude,

    corridorKey: response.corridorKey,

    waypoints: response.waypoints.map(mapWaypoint),

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapSchedule(
  response: JourneyScheduleResponse,
): ProviderJourneySchedule {
  return {
    publicId: response.publicId,
    departureAt: toDate(response.departureAt),
    arrivalAt: toNullableDate(response.arrivalAt),
    timezone: response.timezone,
    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapVehicle(
  response: JourneyVehicleResponse,
): ProviderJourneyVehicle {
  return {
    publicId: response.publicId,

    make: response.make,
    model: response.model,
    year: response.year,
    color: response.color,
    registration: response.registration,

    assetPublicId: response.assetPublicId,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapCapacity(
  response: JourneyCapacityResponse,
): ProviderJourneyCapacity {
  return {
    publicId: response.publicId,

    totalSeats: response.totalSeats,
    bookedSeats: response.bookedSeats,
    availableSeats: response.availableSeats,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapPricing(
  response: JourneyPricingResponse,
): ProviderJourneyPricing {
  return {
    publicId: response.publicId,

    amount: response.amount,
    currency: response.currency,

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapPreferences(
  response: JourneyPreferencesResponse,
): ProviderJourneyPreferences {
  return {
    publicId: response.publicId,

    smoking: mapSmokingPolicy(response.smoking),
    pets: mapPetsPolicy(response.pets),
    luggage: mapLuggagePolicy(response.luggage),
    conversation: mapConversationPreference(response.conversation),
    music: mapMusicPreference(response.music),

    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

function mapAsset(
  response: JourneyAssetResponse,
): ProviderJourneyAsset {
  return {
    publicId: response.publicId,
    assetPublicId: response.assetPublicId,
    type: mapAssetType(response.type),
    sortOrder: response.sortOrder,
    createdAt: toDate(response.createdAt),
    updatedAt: toDate(response.updatedAt),
  };
}

// =============================================================================
// Provider Journey Mapper
// =============================================================================

export class ProviderJourneyMapper {
  // ===========================================================================
  // REST Response
  // ===========================================================================

  static fromResponse(
    response: JourneyResponse,
  ): ProviderJourney {
    return {
      publicId: response.publicId,
      providerPublicId: response.providerPublicId,

      status: mapJourneyStatus(response.status),

      publishedAt: toNullableDate(response.publishedAt),
      startedAt: toNullableDate(response.startedAt),
      completionRequestedAt: toNullableDate(
        response.completionRequestedAt,
      ),
      completedAt: toNullableDate(response.completedAt),
      cancelledAt: toNullableDate(response.cancelledAt),
      expiredAt: toNullableDate(response.expiredAt),

      version: response.version,

      corridor: response.corridor
        ? mapCorridor(response.corridor)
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

      createdAt: toDate(response.createdAt),
      updatedAt: toDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // Collection
  // ===========================================================================

  static fromResponses(
    responses: readonly JourneyResponse[],
  ): ProviderJourney[] {
    return responses.map((response) => this.fromResponse(response));
  }
}