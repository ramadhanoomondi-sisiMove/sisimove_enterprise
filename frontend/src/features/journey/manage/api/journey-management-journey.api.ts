
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/api/journey-management-journey.api.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Management Journey API
//
// Responsibilities:
// - execute authenticated provider Journey requests;
// - retrieve the authenticated provider's journeys;
// - retrieve one provider-owned Journey detail;
// - create a Journey;
// - execute Journey lifecycle operations;
// - manage Journey configuration resources;
// - delegate HTTP execution to AuthenticatedApiClient.
//
// Non-responsibilities:
// - authentication and session storage;
// - date normalization;
// - response mapping;
// - lifecycle inference;
// - authorization decisions;
// - business rule enforcement.
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  RequestOptions,
} from '@/foundation/http';

import {
  JOURNEY_MANAGEMENT_ENDPOINTS,
} from './journey-management.endpoints';

import type {
  ProviderJourneyDetail,
} from '../models/provider-journey-detail.model';

// =============================================================================
// Response Types
// =============================================================================

export interface CreateProviderJourneyResponse {
  publicId: string;
}

// =============================================================================
// Request Types
// =============================================================================

/**
 * Request payloads are intentionally accepted as unknown at this HTTP
 * boundary until their exact backend DTO contracts are connected.
 *
 * The API adapter does not invent or validate backend DTO structures.
 */
export type ProviderJourneyRequestBody = unknown;

// =============================================================================
// API
// =============================================================================

export class JourneyManagementJourneyApi {
  private constructor() {}

  // ---------------------------------------------------------------------------
  // Provider Journey Queries
  // ---------------------------------------------------------------------------

  /**
   * GET /journeys/me
   *
   * Retrieves journeys belonging to the authenticated provider.
   */
  public static async getMyJourneys(
    options: RequestOptions = {},
  ): Promise<ProviderJourneyDetail[]> {
    return authenticatedApiClient.get<ProviderJourneyDetail[]>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.myJourneys(),
      options,
    );
  }

  /**
   * GET /journeys/me/:journeyPublicId
   *
   * Retrieves detailed information for a Journey owned by the
   * authenticated provider.
   */
  public static async getMyJourneyDetails(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<ProviderJourneyDetail> {
    return authenticatedApiClient.get<ProviderJourneyDetail>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.myJourneyDetail(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Journey Creation
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys
   *
   * Creates a Journey for the authenticated provider.
   *
   * The backend generates the Journey public identifier.
   */
  public static async create(
    options: RequestOptions = {},
  ): Promise<CreateProviderJourneyResponse> {
    return authenticatedApiClient.post<CreateProviderJourneyResponse>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.create(),
      undefined,
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Journey Lifecycle
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/publish
   */
  public static async publish(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.publish(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * POST /journeys/:journeyPublicId/start
   */
  public static async start(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.start(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * POST /journeys/:journeyPublicId/complete
   */
  public static async complete(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.complete(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * POST /journeys/:journeyPublicId/cancel
   */
  public static async cancel(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.cancel(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * POST /journeys/:journeyPublicId/expire
   */
  public static async expire(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.expire(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Corridor
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/corridor
   */
  public static async attachCorridor(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.corridor(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/corridor
   */
  public static async removeCorridor(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.corridor(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Waypoints
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/waypoints
   */
  public static async addWaypoint(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.waypoints(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/waypoints/:waypointPublicId
   */
  public static async removeWaypoint(
    journeyPublicId: string,
    waypointPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.waypoint(
        journeyPublicId,
        waypointPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Schedule
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/schedule
   */
  public static async attachSchedule(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.schedule(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/schedule
   */
  public static async removeSchedule(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.schedule(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Vehicle
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/vehicle
   */
  public static async attachVehicle(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.vehicle(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/vehicle
   */
  public static async removeVehicle(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.vehicle(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Capacity
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/capacity
   */
  public static async attachCapacity(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.capacity(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/capacity
   */
  public static async removeCapacity(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.capacity(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Pricing
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/pricing
   */
  public static async attachPricing(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.pricing(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/pricing
   */
  public static async removePricing(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.pricing(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Preferences
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/preferences
   */
  public static async attachPreferences(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.preferences(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/preferences
   */
  public static async removePreferences(
    journeyPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.preferences(
        journeyPublicId,
      ),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Assets
  // ---------------------------------------------------------------------------

  /**
   * POST /journeys/:journeyPublicId/assets
   */
  public static async attachAsset(
    journeyPublicId: string,
    body: ProviderJourneyRequestBody,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.post<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.assets(
        journeyPublicId,
      ),
      body,
      options,
    );
  }

  /**
   * DELETE /journeys/:journeyPublicId/assets/:assetPublicId
   */
  public static async removeAsset(
    journeyPublicId: string,
    assetPublicId: string,
    options: RequestOptions = {},
  ): Promise<void> {
    return authenticatedApiClient.delete<void>(
      JOURNEY_MANAGEMENT_ENDPOINTS.journeys.asset(
        journeyPublicId,
        assetPublicId,
      ),
      options,
    );
  }
}
