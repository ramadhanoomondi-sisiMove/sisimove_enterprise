
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey-boarding.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Mapper
//
// Responsibilities:
// - map the Journey Boarding REST response;
// - normalize serialized date values;
// - map participants and boarding events;
// - preserve the distinction between Boarding and Journey identities;
// - support single-item and collection mapping.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyBoarding,
  ProviderJourneyBoardingCollection,
} from '../models/provider-journey-boarding.model';

// =============================================================================
// REST Response Types
// =============================================================================

type RestDateValue = Date | string;

interface JourneyBoardingParticipantRestResponse {
  publicId: string;
  boardingId: string;
  memberPublicId: string;
  bookingPublicId?: string;
  role: string;
  status: string;
  expectedAt: RestDateValue;
  boardedAt?: RestDateValue;
  withdrawnAt?: RestDateValue;
  noShowAt?: RestDateValue;
  removedAt?: RestDateValue;
  createdAt: RestDateValue;
  updatedAt: RestDateValue;
}

interface JourneyBoardingEventRestResponse {
  publicId: string;
  boardingId: string;
  type: string;
  memberPublicId?: string;
  bookingPublicId?: string;
  actorPublicId?: string;
  occurredAt: RestDateValue;
  metadata?: Record<string, unknown>;
  createdAt: RestDateValue;
}

interface JourneyBoardingRestResponse {
  publicId: string;
  journeyId: string;
  providerPublicId: string;
  status: string;
  boardingStartedAt?: RestDateValue;
  journeyStartedAt?: RestDateValue;
  cancelledAt?: RestDateValue;
  version: number;
  participants: JourneyBoardingParticipantRestResponse[];
  events: JourneyBoardingEventRestResponse[];
  createdAt: RestDateValue;
  updatedAt: RestDateValue;
}

// =============================================================================
// Date Normalization
// =============================================================================

function toDate(value: RestDateValue, field: string): Date {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new TypeError(
      `Invalid date received for boarding field "${field}".`,
    );
  }

  return date;
}

function toOptionalDate(
  value: RestDateValue | undefined,
  field: string,
): Date | undefined {
  return value === undefined
    ? undefined
    : toDate(value, field);
}

// =============================================================================
// Participant Mapper
// =============================================================================

function mapParticipant(
  response: JourneyBoardingParticipantRestResponse,
): ProviderJourneyBoarding['participants'][number] {
  return {
    publicId: response.publicId,
    boardingId: response.boardingId,
    memberPublicId: response.memberPublicId,
    bookingPublicId: response.bookingPublicId,
    role: response.role,
    status: response.status,

    expectedAt: toDate(response.expectedAt, 'expectedAt'),
    boardedAt: toOptionalDate(response.boardedAt, 'boardedAt'),
    withdrawnAt: toOptionalDate(
      response.withdrawnAt,
      'withdrawnAt',
    ),
    noShowAt: toOptionalDate(response.noShowAt, 'noShowAt'),
    removedAt: toOptionalDate(response.removedAt, 'removedAt'),

    createdAt: toDate(response.createdAt, 'createdAt'),
    updatedAt: toDate(response.updatedAt, 'updatedAt'),
  };
}

// =============================================================================
// Event Mapper
// =============================================================================

function mapEvent(
  response: JourneyBoardingEventRestResponse,
): ProviderJourneyBoarding['events'][number] {
  return {
    publicId: response.publicId,
    boardingId: response.boardingId,
    type: response.type,

    memberPublicId: response.memberPublicId,
    bookingPublicId: response.bookingPublicId,
    actorPublicId: response.actorPublicId,

    occurredAt: toDate(response.occurredAt, 'occurredAt'),
    metadata: response.metadata,
    createdAt: toDate(response.createdAt, 'createdAt'),
  };
}

// =============================================================================
// Mapper
// =============================================================================

export class ProviderJourneyBoardingMapper {
  private constructor() {}

  // ---------------------------------------------------------------------------
  // Single Response
  // ---------------------------------------------------------------------------

  public static fromResponse(
    response: JourneyBoardingRestResponse,
  ): ProviderJourneyBoarding {
    return {
      // Boarding aggregate identity.
      publicId: response.publicId,

      // Journey public identity. This is not the Boarding publicId.
      journeyId: response.journeyId,

      providerPublicId: response.providerPublicId,
      status: response.status,

      boardingStartedAt: toOptionalDate(
        response.boardingStartedAt,
        'boardingStartedAt',
      ),

      journeyStartedAt: toOptionalDate(
        response.journeyStartedAt,
        'journeyStartedAt',
      ),

      cancelledAt: toOptionalDate(
        response.cancelledAt,
        'cancelledAt',
      ),

      version: response.version,

      participants: response.participants.map(mapParticipant),
      events: response.events.map(mapEvent),

      createdAt: toDate(response.createdAt, 'createdAt'),
      updatedAt: toDate(response.updatedAt, 'updatedAt'),
    };
  }

  // ---------------------------------------------------------------------------
  // Collection Response
  // ---------------------------------------------------------------------------

  public static fromResponses(
    responses: readonly JourneyBoardingRestResponse[],
  ): ProviderJourneyBoardingCollection {
    return responses.map((response) =>
      ProviderJourneyBoardingMapper.fromResponse(response),
    );
  }
}
