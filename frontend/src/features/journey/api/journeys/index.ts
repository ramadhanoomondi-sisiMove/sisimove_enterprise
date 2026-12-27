
// -----------------------------------------------------------------------------
// sisiMove — Journey API
// -----------------------------------------------------------------------------
//
// Barrel exports for Journey-level HTTP operations.
//
// This module exposes APIs that operate directly on the Journey resource,
// its authenticated projections, creation and lifecycle.
//
// Component-specific APIs remain in their own bounded folders:
//
//   corridor/
//   waypoints/
//   schedule/
//   vehicle/
//   capacity/
//   pricing/
//   preferences/
//   assets/
//
// -----------------------------------------------------------------------------

// =============================================================================
// Public Journey Queries
// =============================================================================

export { getPublicJourneys } from "./get-public-journeys";
export type { GetPublicJourneysQuery } from "./get-public-journeys";

export { getPublicJourney } from "./get-public-journey";

// =============================================================================
// Authenticated Provider Journey Queries
// =============================================================================

export { getMyJourneys } from "./get-my-journeys";

export { getMyJourneyDetails } from "./get-my-journey-details.api";

// =============================================================================
// Journey Creation
// =============================================================================

export { createJourney } from "./create-journey";

// =============================================================================
// Journey Lifecycle
// =============================================================================

export { publishJourney } from "./publish-journey";
export type { PublishJourneyRequest } from "./publish-journey";

export { startJourney } from "./start-journey";
export type { StartJourneyRequest } from "./start-journey";

export { completeJourney } from "./complete-journey";
export type { CompleteJourneyRequest } from "./complete-journey";

export { cancelJourney } from "./cancel-journey";
export type { CancelJourneyRequest } from "./cancel-journey";

export { expireJourney } from "./expire-journey";
export type { ExpireJourneyRequest } from "./expire-journey";
