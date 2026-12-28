
'use client';

// -----------------------------------------------------------------------------
// Path:
// src/features/provider/journey-management/hooks/useProviderJourneyBoardingMutations.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Mutations
//
// Responsibilities:
// - execute supported post-publication Boarding operations;
// - preserve Journey Boarding and participant public identifiers;
// - reuse request DTO types from the API adapter;
// - invalidate affected Boarding queries after successful operations;
// - expose independent mutation states and errors.
//
// Architectural rules:
// - publishing a Journey creates and opens its Boarding aggregate;
// - publishing also boards the provider;
// - this hook does not create, open, or board the provider again;
// - Journey public IDs and Boarding public IDs are never interchangeable;
// - participant operations require the participant public identifier.
//
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  JourneyManagementApi,
} from '../api/journey-management.api';

import type {
  BoardPassengerRequest,
  CancelJourneyBoardingRequest,
  MarkPassengerNoShowRequest,
  RemoveParticipantRequest,
  StartJourneyRequest,
  WithdrawParticipantRequest,
} from '../api/journey-management-boarding.api';

import {
  PROVIDER_JOURNEY_BOARDING_QUERY_KEY,
} from './useProviderJourneyBoarding';

import {
  PROVIDER_JOURNEY_BOARDING_PARTICIPANTS_QUERY_KEY,
} from './useProviderJourneyBoardingParticipants';

import {
  providerJourneyBoardingOperationsKeys,
} from './useProviderJourneyBoardingOperations';

import type {
  ProviderJourneyBoarding,
} from '../models/provider-journey-boarding.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface BoardingMutationVariables {
  journeyBoardingPublicId: string;
}

export interface BoardingParticipantMutationVariables
  extends BoardingMutationVariables {
  participantPublicId: string;
}

export interface StartJourneyMutationVariables
  extends BoardingMutationVariables {
  request?: StartJourneyRequest;
}

export interface CancelJourneyBoardingMutationVariables
  extends BoardingMutationVariables {
  request?: CancelJourneyBoardingRequest;
}

export interface BoardPassengerMutationVariables
  extends BoardingParticipantMutationVariables {
  request?: BoardPassengerRequest;
}

export interface MarkPassengerNoShowMutationVariables
  extends BoardingMutationVariables {
  request: MarkPassengerNoShowRequest;
}

export interface WithdrawParticipantMutationVariables
  extends BoardingMutationVariables {
  request: WithdrawParticipantRequest;
}

export interface RemoveParticipantMutationVariables
  extends BoardingParticipantMutationVariables {
  request?: RemoveParticipantRequest;
}

// =============================================================================
// Hook Options
// =============================================================================

export interface UseProviderJourneyBoardingMutationsOptions {
  journeyPublicId: string;
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyBoardingMutations({
  journeyPublicId,
}: UseProviderJourneyBoardingMutationsOptions) {
  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Query Invalidation
  // ---------------------------------------------------------------------------

  const invalidateBoardingQueries = async (
    journeyBoardingPublicId: string,
  ): Promise<void> => {
    await Promise.all([
      // Legacy Boarding aggregate query.
      queryClient.invalidateQueries({
        queryKey: [
          ...PROVIDER_JOURNEY_BOARDING_QUERY_KEY,
          journeyPublicId,
        ],
      }),

      // Boarding operations workspace.
      queryClient.invalidateQueries({
        queryKey:
          providerJourneyBoardingOperationsKeys.detail(
            journeyPublicId,
          ),
      }),

      // Standalone Boarding participant query.
      queryClient.invalidateQueries({
        queryKey: [
          ...PROVIDER_JOURNEY_BOARDING_PARTICIPANTS_QUERY_KEY,
          journeyBoardingPublicId,
        ],
      }),
    ]);
  };

  // ---------------------------------------------------------------------------
  // Start Journey
  // ---------------------------------------------------------------------------

  const startJourneyMutation = useMutation<
    ProviderJourneyBoarding,
    Error,
    StartJourneyMutationVariables
  >({
    mutationFn: ({
      journeyBoardingPublicId,
      request,
    }) =>
      JourneyManagementApi.boarding.start(
        journeyBoardingPublicId,
        request ?? {},
      ),

    onSuccess: async (_result, variables) => {
      await invalidateBoardingQueries(
        variables.journeyBoardingPublicId,
      );
    },
  });

  // ---------------------------------------------------------------------------
  // Cancel Boarding
  // ---------------------------------------------------------------------------

  const cancelBoardingMutation = useMutation<
    ProviderJourneyBoarding,
    Error,
    CancelJourneyBoardingMutationVariables
  >({
    mutationFn: ({
      journeyBoardingPublicId,
      request,
    }) =>
      JourneyManagementApi.boarding.cancel(
        journeyBoardingPublicId,
        request ?? {},
      ),

    onSuccess: async (_result, variables) => {
      await invalidateBoardingQueries(
        variables.journeyBoardingPublicId,
      );
    },
  });

  // ---------------------------------------------------------------------------
  // Board Passenger
  // ---------------------------------------------------------------------------

  const boardPassengerMutation = useMutation<
    ProviderJourneyBoarding,
    Error,
    BoardPassengerMutationVariables
  >({
    mutationFn: ({
      journeyBoardingPublicId,
      participantPublicId,
      request,
    }) =>
      JourneyManagementApi.boarding.boardPassenger(
        journeyBoardingPublicId,
        participantPublicId,
        request ?? {},
      ),

    onSuccess: async (_result, variables) => {
      await invalidateBoardingQueries(
        variables.journeyBoardingPublicId,
      );
    },
  });

  // ---------------------------------------------------------------------------
  // Mark Passenger No-Show
  // ---------------------------------------------------------------------------

  const markPassengerNoShowMutation = useMutation<
    ProviderJourneyBoarding,
    Error,
    MarkPassengerNoShowMutationVariables
  >({
    mutationFn: ({
      journeyBoardingPublicId,
      request,
    }) =>
      JourneyManagementApi.boarding.markPassengerNoShow(
        journeyBoardingPublicId,
        request.participantPublicId,
        request,
      ),

    onSuccess: async (_result, variables) => {
      await invalidateBoardingQueries(
        variables.journeyBoardingPublicId,
      );
    },
  });

  // ---------------------------------------------------------------------------
  // Withdraw Participant
  // ---------------------------------------------------------------------------

  const withdrawParticipantMutation = useMutation<
    ProviderJourneyBoarding,
    Error,
    WithdrawParticipantMutationVariables
  >({
    mutationFn: ({
      journeyBoardingPublicId,
      request,
    }) =>
      JourneyManagementApi.boarding.withdrawParticipant(
        journeyBoardingPublicId,
        request.participantPublicId,
        request,
      ),

    onSuccess: async (_result, variables) => {
      await invalidateBoardingQueries(
        variables.journeyBoardingPublicId,
      );
    },
  });

  // ---------------------------------------------------------------------------
  // Remove Participant
  // ---------------------------------------------------------------------------

  const removeParticipantMutation = useMutation<
    ProviderJourneyBoarding,
    Error,
    RemoveParticipantMutationVariables
  >({
    mutationFn: ({
      journeyBoardingPublicId,
      participantPublicId,
      request,
    }) =>
      JourneyManagementApi.boarding.removeParticipant(
        journeyBoardingPublicId,
        participantPublicId,
        request ?? {},
      ),

    onSuccess: async (_result, variables) => {
      await invalidateBoardingQueries(
        variables.journeyBoardingPublicId,
      );
    },
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    // Mutation actions.
    startJourney: startJourneyMutation.mutateAsync,
    cancelBoarding: cancelBoardingMutation.mutateAsync,
    boardPassenger: boardPassengerMutation.mutateAsync,
    markPassengerNoShow: markPassengerNoShowMutation.mutateAsync,
    withdrawParticipant: withdrawParticipantMutation.mutateAsync,
    removeParticipant: removeParticipantMutation.mutateAsync,

    // Individual pending states.
    isStartingJourney: startJourneyMutation.isPending,
    isCancellingBoarding: cancelBoardingMutation.isPending,
    isBoardingPassenger: boardPassengerMutation.isPending,
    isMarkingPassengerNoShow: markPassengerNoShowMutation.isPending,
    isWithdrawingParticipant: withdrawParticipantMutation.isPending,
    isRemovingParticipant: removeParticipantMutation.isPending,

    // Individual errors.
    startJourneyError: startJourneyMutation.error,
    cancelBoardingError: cancelBoardingMutation.error,
    boardPassengerError: boardPassengerMutation.error,
    markPassengerNoShowError: markPassengerNoShowMutation.error,
    withdrawParticipantError: withdrawParticipantMutation.error,
    removeParticipantError: removeParticipantMutation.error,

    // Combined submission state.
    isSubmitting:
      startJourneyMutation.isPending ||
      cancelBoardingMutation.isPending ||
      boardPassengerMutation.isPending ||
      markPassengerNoShowMutation.isPending ||
      withdrawParticipantMutation.isPending ||
      removeParticipantMutation.isPending,
  };
}
