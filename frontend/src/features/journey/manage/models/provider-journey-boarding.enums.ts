// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-boarding.enums.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Enums
//
// Responsibilities:
// - define Journey Boarding lifecycle statuses;
// - define boarding participant roles;
// - define boarding participant statuses;
// - define historical boarding event types;
// - provide strongly typed values for boarding UI and application logic.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Journey Boarding Status
// =============================================================================

export const JourneyBoardingStatus = {
  NOT_STARTED: 'NOT_STARTED',
  BOARDING: 'BOARDING',
  STARTED: 'STARTED',
  CANCELLED: 'CANCELLED',
} as const;

export type JourneyBoardingStatus =
  (typeof JourneyBoardingStatus)[keyof typeof JourneyBoardingStatus];

// =============================================================================
// Journey Boarding Participant Role
// =============================================================================

export const JourneyBoardingParticipantRole = {
  PROVIDER: 'PROVIDER',
  PASSENGER: 'PASSENGER',
} as const;

export type JourneyBoardingParticipantRole =
  (typeof JourneyBoardingParticipantRole)[keyof typeof JourneyBoardingParticipantRole];

// =============================================================================
// Journey Boarding Participant Status
// =============================================================================

export const JourneyBoardingParticipantStatus = {
  EXPECTED: 'EXPECTED',
  BOARDED: 'BOARDED',
  WITHDRAWN: 'WITHDRAWN',
  NO_SHOW: 'NO_SHOW',
  REMOVED: 'REMOVED',
} as const;

export type JourneyBoardingParticipantStatus =
  (typeof JourneyBoardingParticipantStatus)[keyof typeof JourneyBoardingParticipantStatus];

// =============================================================================
// Journey Boarding Event Type
// =============================================================================

export const JourneyBoardingEventType = {
  BOARDING_OPENED: 'BOARDING_OPENED',
  PROVIDER_BOARDED: 'PROVIDER_BOARDED',
  PASSENGER_BOARDED: 'PASSENGER_BOARDED',
  PASSENGER_NO_SHOW: 'PASSENGER_NO_SHOW',
  BOARDING_WITHDRAWN: 'BOARDING_WITHDRAWN',
  PARTICIPANT_REMOVED: 'PARTICIPANT_REMOVED',
  JOURNEY_STARTED: 'JOURNEY_STARTED',
  BOARDING_CANCELLED: 'BOARDING_CANCELLED',
} as const;

export type JourneyBoardingEventType =
  (typeof JourneyBoardingEventType)[keyof typeof JourneyBoardingEventType];

// =============================================================================
// Type Guards
// =============================================================================

export function isJourneyBoardingStatus(
  value: string,
): value is JourneyBoardingStatus {
  return Object.values(JourneyBoardingStatus).some(
    (status) => status === value,
  );
}

export function isJourneyBoardingParticipantRole(
  value: string,
): value is JourneyBoardingParticipantRole {
  return Object.values(JourneyBoardingParticipantRole).some(
    (role) => role === value,
  );
}

export function isJourneyBoardingParticipantStatus(
  value: string,
): value is JourneyBoardingParticipantStatus {
  return Object.values(JourneyBoardingParticipantStatus).some(
    (status) => status === value,
  );
}

export function isJourneyBoardingEventType(
  value: string,
): value is JourneyBoardingEventType {
  return Object.values(JourneyBoardingEventType).some(
    (type) => type === value,
  );
}