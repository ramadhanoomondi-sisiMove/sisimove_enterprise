// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-boarding-operations.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Operations Model
//
// Responsibilities:
// - compose boarding information for the provider operations interface;
// - expose boarding participants and event history;
// - maintain independent loading and error states for boarding sections;
// - preserve the distinction between Journey and Boarding identities.
//
// Architectural rules:
// - journeyPublicId identifies the Journey aggregate;
// - boardingPublicId identifies the Boarding aggregate;
// - never use one identifier in place of the other;
// - this is a frontend composition model, not a backend API response.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyBoarding,
} from './provider-journey-boarding.model';

import type {
  ProviderJourneyBoardingParticipantCollection,
} from './provider-journey-boarding-participant.model';

import type {
  ProviderJourneyBoardingEventCollection,
} from './provider-journey-boarding-event.model';

// -----------------------------------------------------------------------------
// Section state
// -----------------------------------------------------------------------------

export type ProviderJourneyBoardingSectionStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'empty'
  | 'error';

export interface ProviderJourneyBoardingSectionState {
  status: ProviderJourneyBoardingSectionStatus;
  error: string | undefined;
}

// -----------------------------------------------------------------------------
// Boarding summary
// -----------------------------------------------------------------------------

export interface ProviderJourneyBoardingOperationsSummary {
  participantsCount: number;
  boardedParticipantsCount: number;
  expectedParticipantsCount: number;
  withdrawnParticipantsCount: number;
  noShowParticipantsCount: number;
  removedParticipantsCount: number;
  eventsCount: number;
}

// -----------------------------------------------------------------------------
// Boarding operations
// -----------------------------------------------------------------------------

export interface ProviderJourneyBoardingOperations {
  /**
   * Public identifier of the Journey aggregate.
   */
  journeyPublicId: string;

  /**
   * Public identifier of the Boarding aggregate.
   *
   * Undefined when a boarding aggregate has not yet been created.
   */
  boardingPublicId: string | undefined;

  /**
   * Boarding aggregate and its core lifecycle information.
   */
  boarding: ProviderJourneyBoarding | null;

  /**
   * Boarding participant collection.
   */
  participants: ProviderJourneyBoardingParticipantCollection;

  /**
   * Boarding event history.
   */
  events: ProviderJourneyBoardingEventCollection;

  /**
   * Derived counts for the boarding operations interface.
   */
  summary: ProviderJourneyBoardingOperationsSummary;

  /**
   * Independent loading and error states.
   */
  sections: {
    boarding: ProviderJourneyBoardingSectionState;
    participants: ProviderJourneyBoardingSectionState;
    events: ProviderJourneyBoardingSectionState;
  };

  /**
   * Timestamp when this frontend composition was last refreshed.
   */
  lastRefreshedAt: Date | undefined;
}

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

export interface ProviderJourneyBoardingOperationsIdentity {
  journeyPublicId: string;
  boardingPublicId: string | undefined;
}

// -----------------------------------------------------------------------------
// Collection
// -----------------------------------------------------------------------------

export type ProviderJourneyBoardingOperationsCollection =
  ProviderJourneyBoardingOperations[];

// -----------------------------------------------------------------------------
// Type guards
// -----------------------------------------------------------------------------

export function hasProviderJourneyBoarding(
  operations: ProviderJourneyBoardingOperations,
): operations is ProviderJourneyBoardingOperations & {
  boarding: ProviderJourneyBoarding;
  boardingPublicId: string;
} {
  return (
    operations.boarding !== null &&
    operations.boardingPublicId !== undefined
  );
}