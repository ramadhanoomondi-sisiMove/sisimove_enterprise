
// -----------------------------------------------------------------------------
// Path:
// src/features/provider/journey-management/api/journey-management-boarding.api.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Management Boarding API
//
// Responsibilities:
// - retrieve Boarding aggregates and participants;
// - retrieve individual participant summaries;
// - retrieve the total participant count;
// - execute supported post-publication Boarding operations.
//
// Architectural rules:
// - publishing a Journey creates and opens its Boarding aggregate;
// - publishing also boards the provider;
// - no duplicate create, open, or provider-board operation is exposed here;
// - Journey, Boarding and Participant public identifiers remain distinct.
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
  ProviderJourneyBoarding,
} from '../models/provider-journey-boarding.model';

import type {
  ProviderJourneyBoardingParticipant,
} from '../models/provider-journey-boarding-participant.model';

// =============================================================================
// Request DTO Types
// =============================================================================

export interface BoardPassengerRequest {
  causationId?: string;
  boardedAt?: string;
}

export interface MarkPassengerNoShowRequest {
  participantPublicId: string;
  causationId?: string;
  noShowAt?: string;
}

export interface WithdrawParticipantRequest {
  participantPublicId: string;
  causationId?: string;
  withdrawnAt?: string;
}

export interface RemoveParticipantRequest {
  causationId?: string;
  removedAt?: string;
}

export interface StartJourneyRequest {
  causationId?: string;
  journeyStartedAt?: string;
}

export interface CancelJourneyBoardingRequest {
  causationId?: string;
  cancelledAt?: string;
}

// =============================================================================
// Journey Management — Boarding API
// =============================================================================

export class JourneyManagementBoardingApi {
  private constructor() {}

  // ===========================================================================
  // Boarding Queries
  // ===========================================================================

  /**
   * GET /journey-boardings/journey/:journeyId
   *
   * journeyPublicId identifies the Journey, not the Boarding aggregate.
   */
  public static getByJourney(
    journeyPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.get<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.byJourney(
        journeyPublicId,
      ),
      options,
    );
  }

  /**
   * GET /journey-boardings/:journeyBoardingPublicId
   */
  public static getByPublicId(
    journeyBoardingPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.get<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.detail(
        journeyBoardingPublicId,
      ),
      options,
    );
  }

  /**
   * GET /journey-boardings/:journeyBoardingPublicId/participants
   */
  public static getParticipants(
    journeyBoardingPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoardingParticipant[]> {
    return authenticatedApiClient.get<
      ProviderJourneyBoardingParticipant[]
    >(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.participants(
        journeyBoardingPublicId,
      ),
      options,
    );
  }

  /**
   * GET /journey-boardings/:journeyBoardingPublicId/participants/:participantIdentityPublicId/summary
   */
  public static getParticipantSummary<TSummary = unknown>(
    journeyBoardingPublicId: string,
    participantIdentityPublicId: string,
    options?: RequestOptions,
  ): Promise<TSummary> {
    return authenticatedApiClient.get<TSummary>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.participantSummary(
        journeyBoardingPublicId,
        participantIdentityPublicId,
      ),
      options,
    );
  }

  /**
   * GET /journey-boardings/participants/count
   */
  public static getParticipantCount(
    options?: RequestOptions,
  ): Promise<number> {
    return authenticatedApiClient.get<number>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.participantCount(),
      options,
    );
  }

  // ===========================================================================
  // Start Journey
  // ===========================================================================

  /**
   * POST /journey-boardings/:journeyBoardingPublicId/start
   *
   * Returns the mapped JourneyBoardingResponse.
   */
  public static start(
    journeyBoardingPublicId: string,
    request: StartJourneyRequest = {},
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.post<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.start(
        journeyBoardingPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Cancel Boarding
  // ===========================================================================

  /**
   * POST /journey-boardings/:journeyBoardingPublicId/cancel
   *
   * Returns the mapped JourneyBoardingResponse.
   */
  public static cancel(
    journeyBoardingPublicId: string,
    request: CancelJourneyBoardingRequest = {},
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.post<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.cancel(
        journeyBoardingPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Board Passenger
  // ===========================================================================

  /**
   * POST /journey-boardings/:journeyBoardingPublicId/participants/:participantPublicId/board
   *
   * Returns the mapped JourneyBoardingResponse.
   */
  public static boardPassenger(
    journeyBoardingPublicId: string,
    participantPublicId: string,
    request: BoardPassengerRequest = {},
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.post<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.boardPassenger(
        journeyBoardingPublicId,
        participantPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Mark Passenger No-Show
  // ===========================================================================

  /**
   * POST /journey-boardings/:journeyBoardingPublicId/participants/:participantPublicId/no-show
   *
   * The participant identity is taken from the route parameter.
   */
  public static markPassengerNoShow(
    journeyBoardingPublicId: string,
    participantPublicId: string,
    request: MarkPassengerNoShowRequest,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.post<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.markPassengerNoShow(
        journeyBoardingPublicId,
        participantPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Withdraw Participant
  // ===========================================================================

  /**
   * POST /journey-boardings/:journeyBoardingPublicId/participants/:participantPublicId/withdraw
   *
   * The participant identity is taken from the route parameter.
   */
  public static withdrawParticipant(
    journeyBoardingPublicId: string,
    participantPublicId: string,
    request: WithdrawParticipantRequest,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.post<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.withdrawParticipant(
        journeyBoardingPublicId,
        participantPublicId,
      ),
      request,
      options,
    );
  }

  // ===========================================================================
  // Remove Participant
  // ===========================================================================

  /**
   * POST /journey-boardings/:journeyBoardingPublicId/participants/:participantPublicId/remove
   *
   * Returns the mapped JourneyBoardingResponse.
   */
  public static removeParticipant(
    journeyBoardingPublicId: string,
    participantPublicId: string,
    request: RemoveParticipantRequest = {},
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.post<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.removeParticipant(
        journeyBoardingPublicId,
        participantPublicId,
      ),
      request,
      options,
    );
  }
}
