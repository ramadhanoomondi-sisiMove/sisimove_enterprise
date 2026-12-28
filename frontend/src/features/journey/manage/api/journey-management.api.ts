
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/api/journey-management.api.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Management API
//
// Responsibilities:
// - expose one entry point for provider journey-management operations;
// - delegate requests to their focused API adapters;
// - preserve each adapter's request options and response types;
// - avoid duplicating HTTP or authentication logic.
//
// -----------------------------------------------------------------------------

import {
  JourneyManagementJourneyApi,
} from './journey-management-journey.api';

import {
  JourneyManagementBookingsApi,
} from './journey-management-bookings.api';

import {
  JourneyManagementBoardingApi,
} from './journey-management-boarding.api';

import {
  journeyManagementMessagesApi,
} from './journey-management-messages.api';

export class JourneyManagementApi {
  private constructor() {}

  // ---------------------------------------------------------------------------
  // Journey Operations
  // ---------------------------------------------------------------------------

  public static readonly journeys =
    JourneyManagementJourneyApi;

  // ---------------------------------------------------------------------------
  // Booking Operations
  // ---------------------------------------------------------------------------

  public static readonly bookings =
    JourneyManagementBookingsApi;

  // ---------------------------------------------------------------------------
  // Boarding Operations
  // ---------------------------------------------------------------------------

  public static readonly boarding =
    JourneyManagementBoardingApi;

  // ---------------------------------------------------------------------------
  // Messaging Operations
  // ---------------------------------------------------------------------------

  public static readonly messages =
    journeyManagementMessagesApi;
}
