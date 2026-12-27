"use client";

// -----------------------------------------------------------------------------
// sisiMove — useMyJourneyDetails
// -----------------------------------------------------------------------------
//
// Authenticated single-Journey details query.
//
// Backend:
//     GET /journeys/me/:journeyPublicId
//
// Responsibilities:
// - retrieve one authenticated Journey detail projection;
// - expose query loading, fetching and error state;
// - support explicit refetch;
// - cache the result by Journey public identifier.
//
// Architectural boundaries:
// - TanStack Query owns client-side query lifecycle and caching.
// - The API adapter owns HTTP transport.
// - The backend owns provider identity and Journey ownership verification.
//
// -----------------------------------------------------------------------------

import { useCallback } from "react";

import { useQuery } from "@tanstack/react-query";

import { getMyJourneyDetails } from "../../api/journeys/get-my-journey-details.api";

import type { MyJourney } from "../../models";

// =============================================================================
// Query Keys
// =============================================================================

export const myJourneyDetailsQueryKeys = {
  all: ["my-journey-details"] as const,

  detail: (journeyPublicId: string) =>
    [...myJourneyDetailsQueryKeys.all, journeyPublicId] as const,
};

// =============================================================================
// Result
// =============================================================================

export interface UseMyJourneyDetailsResult {
  readonly journey: MyJourney | null;
  readonly isLoading: boolean;
  readonly isFetching: boolean;
  readonly error: Error | null;
  readonly refetch: () => Promise<void>;
}

// =============================================================================
// Hook
// =============================================================================

export function useMyJourneyDetails(
  journeyPublicId: string | undefined,
): UseMyJourneyDetailsResult {
  const normalizedJourneyPublicId = journeyPublicId?.trim() ?? "";

  // ---------------------------------------------------------------------------
  // Journey details query
  // ---------------------------------------------------------------------------

  const query = useQuery<MyJourney, Error>({
    queryKey: myJourneyDetailsQueryKeys.detail(
      normalizedJourneyPublicId,
    ),

    queryFn: () =>
      getMyJourneyDetails(normalizedJourneyPublicId),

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
  // Explicit refetch
  // ---------------------------------------------------------------------------

  const refetch = useCallback(async (): Promise<void> => {
    if (normalizedJourneyPublicId.length === 0) {
      throw new Error("Journey public ID is required.");
    }

    const result = await query.refetch();

    if (result.error) {
      throw result.error;
    }
  }, [normalizedJourneyPublicId.length, query]);

  // ---------------------------------------------------------------------------
  // Result
  // ---------------------------------------------------------------------------

  return {
    journey: query.data ?? null,

    isLoading:
      normalizedJourneyPublicId.length > 0 && query.isPending,

    isFetching: query.isFetching,

    error: identifierError ?? query.error,

    refetch,
  };
}
