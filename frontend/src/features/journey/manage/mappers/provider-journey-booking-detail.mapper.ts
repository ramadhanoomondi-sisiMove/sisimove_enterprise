
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey-booking-detail.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Detail Mapper
//
// Responsibilities:
// - normalize the detailed Journey Booking REST response;
// - convert serialized date values into Date instances;
// - preserve null and undefined values from the backend;
// - preserve the separate identities of Booking and Journey;
// - preserve the booking and activity summary response envelope;
// - provide single-item and collection mapping.
//
// This mapper does not:
// - calculate booking prices;
// - infer booking or journey lifecycle states;
// - construct missing traveller or trust information;
// - make authorization decisions.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyBookingDetailResponse,
  ProviderJourneyBookingDetailCollection,
} from '../models/provider-journey-booking-detail.model';

// =============================================================================
// REST Date Value
// =============================================================================

type RestDateValue = Date | string;

// =============================================================================
// Date Normalization
// =============================================================================

const DATE_FIELD_NAMES: ReadonlySet<string> = new Set([
  'departureAt',
  'arrivalAt',
  'confirmedAt',
  'cancelledAt',
  'completedAt',
  'expiredAt',
  'authorizedAt',
  'capturedAt',
  'failedAt',
  'refundedAt',
  'expectedAt',
  'boardedAt',
  'withdrawnAt',
  'noShowAt',
  'removedAt',
  'occurredAt',
  'publishedAt',
  'startedAt',
  'completionRequestedAt',
  'createdAt',
  'updatedAt',
]);

function normalizeDateValue(
  value: RestDateValue,
  fieldName: string,
): Date {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new TypeError(
      `Invalid date value received for "${fieldName}".`,
    );
  }

  return date;
}

function normalizeDates<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => normalizeDates(item)) as T;
  }

  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (value instanceof Date) {
    return value;
  }

  const normalized: Record<string, unknown> = {};

  for (const [key, nestedValue] of Object.entries(value)) {
    if (
      DATE_FIELD_NAMES.has(key) &&
      (
        typeof nestedValue === 'string' ||
        nestedValue instanceof Date
      )
    ) {
      normalized[key] = normalizeDateValue(
        nestedValue,
        key,
      );
      continue;
    }

    normalized[key] = normalizeDates(nestedValue);
  }

  return normalized as T;
}

// =============================================================================
// Mapper
// =============================================================================

export class ProviderJourneyBookingDetailMapper {
  private constructor() {}

  // ---------------------------------------------------------------------------
  // Single Response
  // ---------------------------------------------------------------------------

  /**
   * Maps one complete detailed Journey Booking response.
   *
   * The response envelope is preserved:
   * - booking
   * - activitySummary
   *
   * Only serialized date values are normalized.
   */
  public static fromResponse(
    response: ProviderJourneyBookingDetailResponse,
  ): ProviderJourneyBookingDetailResponse {
    return normalizeDates(response);
  }

  // ---------------------------------------------------------------------------
  // Collection Response
  // ---------------------------------------------------------------------------

  /**
   * Maps a collection of complete detailed Journey Booking responses.
   */
  public static fromResponses(
    responses: readonly ProviderJourneyBookingDetailResponse[],
  ): ProviderJourneyBookingDetailCollection {
    return responses.map((response) =>
      ProviderJourneyBookingDetailMapper.fromResponse(response),
    );
  }
}
