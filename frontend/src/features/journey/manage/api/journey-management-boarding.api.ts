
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
// Journey Management — Boarding API
// =============================================================================
//
// Responsibilities:
// - retrieve boarding information for a Journey;
// - retrieve a boarding record by its public identifier;
// - retrieve boarding participants;
// - retrieve an individual participant summary;
// - retrieve the total participant count.
//
// This adapter does not implement boarding lifecycle transitions.
// =============================================================================

export class JourneyManagementBoardingApi {
  private constructor() {}

  // ===========================================================================
  // Boarding By Journey
  // ===========================================================================

  public static getByJourney(
    journeyPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoarding> {
    return authenticatedApiClient.get<ProviderJourneyBoarding>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.byJourney(journeyPublicId),
      options,
    );
  }

  // ===========================================================================
  // Boarding By Public ID
  // ===========================================================================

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

  // ===========================================================================
  // Boarding Participants
  // ===========================================================================

  public static getParticipants(
    journeyBoardingPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBoardingParticipant[]> {
    return authenticatedApiClient.get<ProviderJourneyBoardingParticipant[]>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.participants(
        journeyBoardingPublicId,
      ),
      options,
    );
  }

  // ===========================================================================
  // Participant Summary
  // ===========================================================================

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

  // ===========================================================================
  // Participant Count
  // ===========================================================================

  public static getParticipantCount(
    options?: RequestOptions,
  ): Promise<number> {
    return authenticatedApiClient.get<number>(
      JOURNEY_MANAGEMENT_ENDPOINTS.boarding.participantCount(),
      options,
    );
  }
}
