// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Model
//
// Responsibilities:
// - represent the provider-facing Journey response;
// - define the nested Journey data structures;
// - preserve backend response field names and nullability;
// - provide strongly typed Journey status, waypoint and preference values.
//
// Dependencies:
// - journey-management.enums.ts
//
// This model intentionally does not include booking, boarding, messaging,
// activity, lifecycle capability or operational models.
// Those concerns belong to their respective models.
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

// -----------------------------------------------------------------------------
// Provider Journey
// -----------------------------------------------------------------------------

export interface ProviderJourney {
  id: string;
  publicId: string;
  providerPublicId: string;

  status: JourneyStatus;

  publishedAt: Date | null;
  startedAt: Date | null;
  completionRequestedAt: Date | null;
  completedAt: Date | null;
  cancelledAt: Date | null;
  expiredAt: Date | null;

  version: number;

  corridor: ProviderJourneyCorridor | null;
  schedule: ProviderJourneySchedule | null;
  vehicle: ProviderJourneyVehicle | null;
  capacity: ProviderJourneyCapacity | null;
  pricing: ProviderJourneyPricing | null;
  preferences: ProviderJourneyPreferences | null;

  assets: ProviderJourneyAsset[];

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Corridor
// -----------------------------------------------------------------------------

export interface ProviderJourneyCorridor {
  id: string;
  publicId: string;

  originName: string;
  destinationName: string;

  originLatitude: number;
  originLongitude: number;

  destinationLatitude: number;
  destinationLongitude: number;

  corridorKey: string | null;

  waypoints: ProviderJourneyWaypoint[];

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Waypoint
// -----------------------------------------------------------------------------

export interface ProviderJourneyWaypoint {
  id: string;
  publicId: string;

  type: JourneyWaypointType;
  sequence: number;

  name: string;

  latitude: number;
  longitude: number;

  pickupAllowed: boolean;
  dropoffAllowed: boolean;

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Schedule
// -----------------------------------------------------------------------------

export interface ProviderJourneySchedule {
  id: string;
  publicId: string;

  departureAt: Date;
  arrivalAt: Date | null;

  timezone: string;

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Vehicle
// -----------------------------------------------------------------------------

export interface ProviderJourneyVehicle {
  id: string;
  publicId: string;

  make: string;
  model: string;
  year: number | null;
  color: string | null;
  registration: string | null;

  assetPublicId: string | null;

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Capacity
// -----------------------------------------------------------------------------

export interface ProviderJourneyCapacity {
  id: string;
  publicId: string;

  totalSeats: number;
  bookedSeats: number;
  availableSeats: number;

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Pricing
// -----------------------------------------------------------------------------

export interface ProviderJourneyPricing {
  id: string;
  publicId: string;

  amount: number;
  currency: string;

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Preferences
// -----------------------------------------------------------------------------

export interface ProviderJourneyPreferences {
  id: string;
  publicId: string;

  smoking: JourneySmokingPolicy;
  pets: JourneyPetsPolicy;
  luggage: JourneyLuggagePolicy;
  conversation: JourneyConversationPreference;
  music: JourneyMusicPreference;

  createdAt: Date;
  updatedAt: Date;
}

// -----------------------------------------------------------------------------
// Journey Assets
// -----------------------------------------------------------------------------

export interface ProviderJourneyAsset {
  id: string;
  publicId: string;

  assetPublicId: string;
  type: JourneyAssetType;
  sortOrder: number;

  createdAt: Date;
  updatedAt: Date;
}