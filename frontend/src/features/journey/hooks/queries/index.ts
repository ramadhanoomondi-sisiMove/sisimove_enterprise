// -----------------------------------------------------------------------------
// sisiMove — Journey Query Hooks
// -----------------------------------------------------------------------------
//
// Central export surface for Journey query hooks.
//
// Responsibilities:
// - expose authenticated Journey queries;
// - expose public Journey queries;
// - expose query result contracts;
// - keep query implementations within their respective modules.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Authenticated Journey Queries
// =============================================================================

export {
  useMyJourney,
  myJourneysQueryKeys,
} from "./use-my-journey";

export type {
  UseMyJourneyResult,
} from "./use-my-journey";

export {
  useMyJourneys,
} from "./use-my-journeys";

export type {
  UseMyJourneysResult,
} from "./use-my-journeys";

export {
  useMyJourneyDetails,
  myJourneyDetailsQueryKeys,
} from "./use-my-journey-details";

export type {
  UseMyJourneyDetailsResult,
} from "./use-my-journey-details";

// =============================================================================
// Public Journey Queries
// =============================================================================

export {
  usePublicJourney,
} from "./use-public-journey";

export type {
  UsePublicJourneyResult,
} from "./use-public-journey";

export {
  usePublicJourneys,
} from "./use-public-journeys";

export type {
  UsePublicJourneysResult,
} from "./use-public-journeys";