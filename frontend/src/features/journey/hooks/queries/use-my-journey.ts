
"use client";

// -----------------------------------------------------------------------------
// sisiMove — useMyJourney
// -----------------------------------------------------------------------------
//
// Authenticated single-Journey selection from the provider's Journey collection.
//
// Backend:
//     GET /journeys/me
//
// The backend returns the authenticated provider's MyJourney collection.
// This hook selects one Journey by its public identifier.
//
// Architectural boundaries:
// - TanStack Query owns query lifecycle and caching.
// - getMyJourneys owns HTTP transport.
// - The backend derives provider identity from the authenticated JWT.
// - This hook does not retrieve the dedicated Journey detail projection.
//
// -----------------------------------------------------------------------------

import { useQuery } from "@tanstack/react-query";

import { getMyJourneys } from "../../api/journeys/get-my-journeys";

import type { MyJourney } from "../../models";

// =============================================================================
// Query Keys
// =============================================================================

export const myJourneysQueryKeys = {
  all: ["my-journeys"] as const,
};

// =============================================================================
// Result
// =============================================================================

export interface UseMyJourneyResult {
  readonly journey: MyJourney | null;
  readonly isLoading: boolean;
  readonly isFetching: boolean;
  readonly error: Error | null;
  readonly refetch: () => Promise<void>;
}

// =============================================================================
// Hook
// =============================================================================

export function useMyJourney(
  journeyPublicId: string | undefined,
): UseMyJourneyResult {
  const normalizedJourneyPublicId = journeyPublicId?.trim() ?? "";

  // ---------------------------------------------------------------------------
  // Authenticated Journey collection query
  // ---------------------------------------------------------------------------

  const query = useQuery<MyJourney[], Error>({
    queryKey: myJourneysQueryKeys.all,

    queryFn: () => getMyJourneys(),

    enabled: normalizedJourneyPublicId.length > 0,
  });

  // ---------------------------------------------------------------------------
  // Identifier validation
  // ---------------------------------------------------------------------------

  const identifierError =
    normalizedJourneyPublicId.length === 0
      ? new Error("Journey public ID is required.")
      : null;

  // ---------------------------------------------------------------------------
  // Selected Journey
  // ---------------------------------------------------------------------------

  const journey =
    query.data?.find(
      (candidate) => candidate.publicId === normalizedJourneyPublicId,
    ) ?? null;

  // ---------------------------------------------------------------------------
  // Explicit refetch
  // ---------------------------------------------------------------------------
  //
  // Refetch does not change the editor's loading state.
  //
  // The existing Journey remains available while the collection is refreshed.
  //
  // ---------------------------------------------------------------------------

  const refetch = async (): Promise<void> => {
    if (normalizedJourneyPublicId.length === 0) {
      throw new Error("Journey public ID is required.");
    }

    const result = await query.refetch();

    if (result.error) {
      throw result.error;
    }
  };

  // ---------------------------------------------------------------------------
  // Result
  // ---------------------------------------------------------------------------

  return {
    journey,
    isLoading:
      normalizedJourneyPublicId.length > 0 && query.isLoading,
    isFetching: query.isFetching,
    error: identifierError ?? query.error,
    refetch,
  };
}
