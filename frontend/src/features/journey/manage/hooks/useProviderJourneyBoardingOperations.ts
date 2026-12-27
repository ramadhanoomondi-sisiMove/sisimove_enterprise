
'use client';

// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyBoardingOperations.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Operations Hook
//
// Responsibilities:
// - load the Boarding aggregate for a Journey;
// - expose Boarding participants;
// - expose historical Boarding events;
// - derive operational participant counts;
// - expose independent section states;
// - expose refresh and query status;
// - preserve Journey and Boarding public identifier boundaries.
//
// Architectural rules:
// - journeyPublicId identifies the Journey aggregate;
// - boardingPublicId identifies the Boarding aggregate;
// - never substitute one identifier for the other;
// - participants and events come from the Boarding aggregate;
// - participant counts are derived from authoritative participant statuses.
//
// -----------------------------------------------------------------------------

import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { JourneyManagementApi } from '../api/journey-management.api';

import {
  JourneyBoardingParticipantStatus,
} from '../models/provider-journey-boarding.enums';

import type {
  ProviderJourneyBoardingOperations,
  ProviderJourneyBoardingSectionState,
} from '../models/provider-journey-boarding-operations.model';

import type {
  ProviderJourneyBoardingParticipantCollection,
} from '../models/provider-journey-boarding-participant.model';

import type {
  ProviderJourneyBoardingEventCollection,
} from '../models/provider-journey-boarding-event.model';

// =============================================================================
// Constants
// =============================================================================

const EMPTY_PARTICIPANTS: ProviderJourneyBoardingParticipantCollection = [];

const EMPTY_EVENTS: ProviderJourneyBoardingEventCollection = [];

// =============================================================================
// Query Keys
// =============================================================================

export const providerJourneyBoardingOperationsKeys = {
  all: ['provider', 'journey-boarding-operations'] as const,

  detail: (journeyPublicId: string) =>
    [
      ...providerJourneyBoardingOperationsKeys.all,
      journeyPublicId,
    ] as const,
};

// =============================================================================
// Options
// =============================================================================

export interface UseProviderJourneyBoardingOperationsOptions {
  journeyPublicId: string;
  enabled?: boolean;
}

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string | undefined {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return error === undefined || error === null
    ? undefined
    : 'An unexpected error occurred while loading boarding information.';
}

function createSectionState(
  status: ProviderJourneyBoardingSectionState['status'],
  error?: unknown,
): ProviderJourneyBoardingSectionState {
  return {
    status,
    error: getErrorMessage(error),
  };
}

function countParticipants(
  participants: ProviderJourneyBoardingParticipantCollection,
) {
  return {
    participantsCount: participants.length,

    boardedParticipantsCount: participants.filter(
      (participant) =>
        participant.status === JourneyBoardingParticipantStatus.BOARDED,
    ).length,

    expectedParticipantsCount: participants.filter(
      (participant) =>
        participant.status === JourneyBoardingParticipantStatus.EXPECTED,
    ).length,

    withdrawnParticipantsCount: participants.filter(
      (participant) =>
        participant.status === JourneyBoardingParticipantStatus.WITHDRAWN,
    ).length,

    noShowParticipantsCount: participants.filter(
      (participant) =>
        participant.status === JourneyBoardingParticipantStatus.NO_SHOW,
    ).length,

    removedParticipantsCount: participants.filter(
      (participant) =>
        participant.status === JourneyBoardingParticipantStatus.REMOVED,
    ).length,
  };
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyBoardingOperations({
  journeyPublicId,
  enabled = true,
}: UseProviderJourneyBoardingOperationsOptions) {
  const isEnabled =
    enabled && journeyPublicId.trim().length > 0;

  // ---------------------------------------------------------------------------
  // Boarding Aggregate
  // ---------------------------------------------------------------------------

  const boardingQuery = useQuery({
    queryKey:
      providerJourneyBoardingOperationsKeys.detail(journeyPublicId),

    queryFn: () =>
      JourneyManagementApi.boarding.getByJourney(journeyPublicId),

    enabled: isEnabled,

    staleTime: 30_000,
  });

  const boarding = boardingQuery.data ?? null;

  const boardingPublicId = boarding?.publicId;

  // ---------------------------------------------------------------------------
  // Composed Collections
  // ---------------------------------------------------------------------------

  // Participants and events are embedded in the Boarding aggregate.
  // Stable module-level fallbacks prevent new array references on each render.

  const participants =
    boarding?.participants ?? EMPTY_PARTICIPANTS;

  const events =
    boarding?.events ?? EMPTY_EVENTS;

  // ---------------------------------------------------------------------------
  // Summary
  // ---------------------------------------------------------------------------

  const summary = useMemo(
    () => ({
      ...countParticipants(participants),
      eventsCount: events.length,
    }),
    [participants, events],
  );

  // ---------------------------------------------------------------------------
  // Section States
  // ---------------------------------------------------------------------------

  const boardingSection: ProviderJourneyBoardingSectionState =
    !isEnabled
      ? createSectionState('idle')
      : boardingQuery.isPending
        ? createSectionState('loading')
        : boardingQuery.isError
          ? createSectionState('error', boardingQuery.error)
          : createSectionState('success');

  const participantsSection: ProviderJourneyBoardingSectionState =
    !isEnabled
      ? createSectionState('idle')
      : boardingQuery.isPending
        ? createSectionState('loading')
        : boardingQuery.isError
          ? createSectionState('error', boardingQuery.error)
          : createSectionState(
              participants.length === 0 ? 'empty' : 'success',
            );

  const eventsSection: ProviderJourneyBoardingSectionState =
    !isEnabled
      ? createSectionState('idle')
      : boardingQuery.isPending
        ? createSectionState('loading')
        : boardingQuery.isError
          ? createSectionState('error', boardingQuery.error)
          : createSectionState(
              events.length === 0 ? 'empty' : 'success',
            );

  // ---------------------------------------------------------------------------
  // Last Refreshed
  // ---------------------------------------------------------------------------

  const lastRefreshedAt =
    boardingQuery.dataUpdatedAt > 0
      ? new Date(boardingQuery.dataUpdatedAt)
      : undefined;

  // ---------------------------------------------------------------------------
  // Operations Workspace
  // ---------------------------------------------------------------------------

  const operations: ProviderJourneyBoardingOperations = {
    journeyPublicId,

    boardingPublicId,

    boarding,

    participants,

    events,

    summary,

    sections: {
      boarding: boardingSection,
      participants: participantsSection,
      events: eventsSection,
    },

    lastRefreshedAt,
  };

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const refetch = async () => {
    return boardingQuery.refetch();
  };

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    ...operations,

    isEnabled,

    isLoading: boardingQuery.isPending,

    isFetching: boardingQuery.isFetching,

    isError: boardingQuery.isError,

    error: boardingQuery.error ?? null,

    refetch,
  };
}
