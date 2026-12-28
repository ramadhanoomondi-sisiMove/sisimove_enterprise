
// -----------------------------------------------------------------------------
// Path: src/features/journey-management/mappers/my-journey.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — My Journey Mapper
//
// Responsibilities:
// - map the authenticated MyJourney REST response into the frontend model;
// - preserve nullable nested response objects;
// - delegate nested Journey mapping to their respective mappers;
// - preserve Booking and Boarding domain boundaries;
// - preserve Completion, Settlement, Messaging and Support domain data;
// - keep backend response mapping separate from UI presentation logic.
//
// -----------------------------------------------------------------------------

import type { MyJourney } from "../models/my-journey";
import type { JourneyStatus } from "../models/journey-status";

import { JourneyRouteMapper } from "./journey-route.mapper";
import type { JourneyRouteResponse } from "./journey-route.mapper";

import { JourneyScheduleMapper } from "./journey-schedule.mapper";
import type { JourneyScheduleResponse } from "./journey-schedule.mapper";

import { JourneyVehicleMapper } from "./journey-vehicle.mapper";
import type { JourneyVehicleResponse } from "./journey-vehicle.mapper";

import { JourneyCapacityMapper } from "./journey-capacity.mapper";
import type { JourneyCapacityResponse } from "./journey-capacity.mapper";

import { JourneyPricingMapper } from "./journey-pricing.mapper";
import type { JourneyPricingResponse } from "./journey-pricing.mapper";

import { JourneyPreferencesMapper } from "./journey-preferences.mapper";
import type { JourneyPreferencesResponse } from "./journey-preferences.mapper";

import { JourneyAssetMapper } from "./journey-asset.mapper";
import type { JourneyAssetResponse } from "./journey-asset.mapper";

import type { JourneyBooking } from "@/features/journey-booking";
import type { JourneyBoarding } from "@/features/journey-boarding/models";

// =============================================================================
// REST Response Contract
// =============================================================================

export interface MyJourneyResponse {
  readonly publicId: string;
  readonly status: string;

  readonly unreadMessagesCount: number;

  readonly publishedAt: string | null;
  readonly startedAt: string | null;
  readonly completionRequestedAt: string | null;
  readonly completedAt: string | null;
  readonly cancelledAt: string | null;
  readonly expiredAt: string | null;

  readonly route: JourneyRouteResponse | null;
  readonly schedule: JourneyScheduleResponse | null;
  readonly vehicle: JourneyVehicleResponse | null;
  readonly capacity: JourneyCapacityResponse | null;
  readonly pricing: JourneyPricingResponse | null;
  readonly preferences: JourneyPreferencesResponse | null;

  readonly assets: readonly JourneyAssetResponse[];

  // ---------------------------------------------------------------------------
  // Booking and Boarding
  // ---------------------------------------------------------------------------

  readonly bookings: readonly JourneyBooking[];
  readonly boarding: JourneyBoarding | null;

  // ---------------------------------------------------------------------------
  // Completion and Settlement
  // ---------------------------------------------------------------------------

  readonly completion: MyJourney["completion"];
  readonly settlement: MyJourney["settlement"];

  // ---------------------------------------------------------------------------
  // Messaging and Support
  // ---------------------------------------------------------------------------

  readonly conversations: MyJourney["conversations"];
  readonly supportCases: MyJourney["supportCases"];

  readonly createdAt: string;
  readonly updatedAt: string;
}

// =============================================================================
// My Journey Mapper
// =============================================================================

export const MyJourneyMapper = {
  // ===========================================================================
  // Single Response
  // ===========================================================================

  fromResponse(response: MyJourneyResponse): MyJourney {
    return {
      publicId: response.publicId,
      status: response.status as JourneyStatus,

      unreadMessagesCount: response.unreadMessagesCount,

      // -----------------------------------------------------------------------
      // Journey Lifecycle
      // -----------------------------------------------------------------------

      publishedAt: response.publishedAt,
      startedAt: response.startedAt,
      completionRequestedAt: response.completionRequestedAt,
      completedAt: response.completedAt,
      cancelledAt: response.cancelledAt,
      expiredAt: response.expiredAt,

      // -----------------------------------------------------------------------
      // Journey Details
      // -----------------------------------------------------------------------

      route: response.route
        ? JourneyRouteMapper.fromResponse(response.route)
        : null,

      schedule: response.schedule
        ? JourneyScheduleMapper.fromResponse(response.schedule)
        : null,

      vehicle: response.vehicle
        ? JourneyVehicleMapper.fromResponse(response.vehicle)
        : null,

      capacity: response.capacity
        ? JourneyCapacityMapper.fromResponse(response.capacity)
        : null,

      pricing: response.pricing
        ? JourneyPricingMapper.fromResponse(response.pricing)
        : null,

      preferences: response.preferences
        ? JourneyPreferencesMapper.fromResponse(response.preferences)
        : null,

      assets: JourneyAssetMapper.fromResponses(response.assets),

      // -----------------------------------------------------------------------
      // Booking and Boarding
      // -----------------------------------------------------------------------

      bookings: response.bookings,
      boarding: response.boarding,

      // -----------------------------------------------------------------------
      // Completion and Settlement
      // -----------------------------------------------------------------------

      completion: response.completion,
      settlement: response.settlement,

      // -----------------------------------------------------------------------
      // Messaging and Support
      // -----------------------------------------------------------------------

      conversations: response.conversations,
      supportCases: response.supportCases,

      // -----------------------------------------------------------------------
      // Audit Timestamps
      // -----------------------------------------------------------------------

      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  },

  // ===========================================================================
  // Collection
  // ===========================================================================

  fromResponses(
    responses: readonly MyJourneyResponse[],
  ): MyJourney[] {
    return responses.map((response) =>
      MyJourneyMapper.fromResponse(response),
    );
  },
};
