
// -----------------------------------------------------------------------------
// sisiMove — Get My Journey Details API
// -----------------------------------------------------------------------------
//
// Authenticated provider Journey details query.
//
// Backend:
//
//   GET /api/v1/journeys/me/:journeyPublicId
//
// The backend derives provider identity from the authenticated session.
// The frontend supplies only the public identifier of the Journey.
//
// Architectural boundary:
//
//   Authenticated My Journey Details
//       │
//       ▼
//   getMyJourneyDetails()
//       │
//       ▼
//   authenticatedApiClient
//       │
//       ▼
//   GET /journeys/me/:journeyPublicId
//
// This adapter is responsible only for HTTP transport.
//
// It does not:
// - read authSessionStorage directly;
// - reconstruct the Journey aggregate;
// - determine Journey ownership;
// - perform React Query operations;
// - calculate available seats;
// - apply Journey lifecycle rules;
// - fabricate missing Journey components.
//
// The authenticated API client owns authentication concerns.
//
// -----------------------------------------------------------------------------

import { authenticatedApiClient } from "@/features/authentication/http/authenticated-api-client";

import type { RequestOptions } from "@/foundation/http";

import type { MyJourney } from "../../models/my-journey";

// =============================================================================
// API
// =============================================================================

/**
 * Fetch the detailed Journey projection belonging to the currently
 * authenticated provider.
 *
 * Backend:
 *
 *   GET /journeys/me/:journeyPublicId
 *
 * Authentication is supplied automatically by authenticatedApiClient.
 *
 * The backend detail handler composes the Journey projection with its
 * associated cross-domain information.
 *
 * @param journeyPublicId Public identifier of the Journey.
 * @param options Optional HTTP request configuration.
 *
 * @returns The enriched authenticated Journey projection.
 */
export async function getMyJourneyDetails(
  journeyPublicId: string,
  options: RequestOptions = {},
): Promise<MyJourney> {
  return authenticatedApiClient.get<MyJourney>(
    `/journeys/me/${encodeURIComponent(journeyPublicId)}`,
    options,
  );
}
