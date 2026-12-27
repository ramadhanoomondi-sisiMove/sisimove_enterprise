
/**
 * -----------------------------------------------------------------------------
 * SisiMove — Journey Management Enums
 * -----------------------------------------------------------------------------
 *
 * Path:
 * src/features/provider/journey-management/models/journey-management.enums.ts
 *
 * Responsibilities:
 * - Define frontend representations of Journey domain enum values.
 * - Preserve exact backend enum values.
 * - Provide reusable runtime constants and TypeScript union types.
 *
 * Architecture:
 * - No external dependencies.
 * - No UI dependencies.
 * - No API dependencies.
 * - No business logic.
 *
 * IMPORTANT:
 * These values must remain aligned with the backend Prisma enums.
 * -----------------------------------------------------------------------------
 */

/**
 * Journey lifecycle status.
 */
export const JourneyStatus = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  FULL: 'FULL',
  BOARDING: 'BOARDING',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETION_PENDING: 'COMPLETION_PENDING',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED',
} as const;

export type JourneyStatus =
  (typeof JourneyStatus)[keyof typeof JourneyStatus];

/**
 * Journey waypoint classification.
 */
export const JourneyWaypointType = {
  ORIGIN: 'ORIGIN',
  DESTINATION: 'DESTINATION',
  PICKUP: 'PICKUP',
  DROPOFF: 'DROPOFF',
  WAYPOINT: 'WAYPOINT',
} as const;

export type JourneyWaypointType =
  (typeof JourneyWaypointType)[keyof typeof JourneyWaypointType];

/**
 * Journey smoking policy.
 */
export const JourneySmokingPolicy = {
  ALLOWED: 'ALLOWED',
  NOT_ALLOWED: 'NOT_ALLOWED',
} as const;

export type JourneySmokingPolicy =
  (typeof JourneySmokingPolicy)[keyof typeof JourneySmokingPolicy];

/**
 * Journey pets policy.
 */
export const JourneyPetsPolicy = {
  ALLOWED: 'ALLOWED',
  NOT_ALLOWED: 'NOT_ALLOWED',
  SERVICE_ANIMALS_ONLY: 'SERVICE_ANIMALS_ONLY',
} as const;

export type JourneyPetsPolicy =
  (typeof JourneyPetsPolicy)[keyof typeof JourneyPetsPolicy];

/**
 * Journey luggage policy.
 */
export const JourneyLuggagePolicy = {
  NONE: 'NONE',
  LIMITED: 'LIMITED',
  STANDARD: 'STANDARD',
  LARGE: 'LARGE',
} as const;

export type JourneyLuggagePolicy =
  (typeof JourneyLuggagePolicy)[keyof typeof JourneyLuggagePolicy];

/**
 * Journey conversation preference.
 */
export const JourneyConversationPreference = {
  QUIET: 'QUIET',
  MODERATE: 'MODERATE',
  SOCIAL: 'SOCIAL',
} as const;

export type JourneyConversationPreference =
  (typeof JourneyConversationPreference)[keyof typeof JourneyConversationPreference];

/**
 * Journey music preference.
 */
export const JourneyMusicPreference = {
  NONE: 'NONE',
  LOW: 'LOW',
  MODERATE: 'MODERATE',
  ANY: 'ANY',
} as const;

export type JourneyMusicPreference =
  (typeof JourneyMusicPreference)[keyof typeof JourneyMusicPreference];

/**
 * Journey asset classification.
 */
export const JourneyAssetType = {
  VEHICLE: 'VEHICLE',
  ROUTE: 'ROUTE',
  OTHER: 'OTHER',
} as const;

export type JourneyAssetType =
  (typeof JourneyAssetType)[keyof typeof JourneyAssetType];
