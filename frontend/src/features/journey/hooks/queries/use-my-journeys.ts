
"use client";

// -----------------------------------------------------------------------------
// sisiMove — useMyJourneys
// -----------------------------------------------------------------------------
//
// Loads the authenticated provider's Journey collection.
//
// Backend:
//     GET /journeys/me
//
// Responsibilities:
// - execute the authenticated My Journeys API query;
// - expose collection loading, error and data state;
// - provide an explicit refetch operation.
//
// Architectural boundaries:
// - TanStack Query owns query lifecycle and caching.
// - getMyJourneys owns HTTP transport.
// - authenticatedApiClient owns authentication.
// - The backend supplies authoritative Journey projections.
//
// This hook does not:
// - access authentication session storage;
// - reconstruct Journey domain behaviour;
// - calculate Journey lifecycle state;
// - retrieve the dedicated single-Journey detail projection.
//
// -----------------------------------------------------------------------------

import { useQuery } from "@tanstack/react-query";

import { getMyJourneys } from "../../api/journeys/get-my-journeys";

import type { MyJourney } from "../../models/my-journey";

// =============================================================================
// Query Keys
// =============================================================================

export const myJourneysQueryKeys = {
  all: ["my-journeys"] as const,
};

// =============================================================================
// Result
// =============================================================================

export interface UseMyJourneysResult {
  readonly journeys: MyJourney[];
  readonly isLoading: boolean;
  readonly error: Error | null;
  readonly refetch: () => Promise<void>;
}

// =============================================================================
// Hook
// =============================================================================

export function useMyJourneys(): UseMyJourneysResult {
  // ---------------------------------------------------------------------------
  // Authenticated Journey collection query
  // ---------------------------------------------------------------------------

  const query = useQuery<MyJourney[], Error>({
    queryKey: myJourneysQueryKeys.all,

    queryFn: () => getMyJourneys(),
  });

  // ---------------------------------------------------------------------------
  // Explicit refetch
  // ---------------------------------------------------------------------------

  const refetch = async (): Promise<void> => {
    const result = await query.refetch();

    if (result.error) {
      throw result.error;
    }
  };

  // ---------------------------------------------------------------------------
  // Result
  // ---------------------------------------------------------------------------

  return {
    journeys: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch,
  };
}
