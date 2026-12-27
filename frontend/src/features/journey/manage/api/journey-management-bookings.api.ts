
import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  RequestOptions,
} from '@/foundation/http';

import {
  JOURNEY_MANAGEMENT_ENDPOINTS,
} from './journey-management.endpoints';

import type {
  ProviderJourneyBooking,
} from '../models/provider-journey-booking.model';

import type {
  ProviderJourneyBookingDetailResponse,
} from '../models/provider-journey-booking-detail.model';

// =============================================================================
// Journey Management — Booking API
// =============================================================================
//
// Responsibilities:
// - retrieve bookings associated with a provider-owned Journey;
// - retrieve the detailed representation of one Journey Booking.
//
// This adapter is transport-focused. It does not implement booking lifecycle
// rules, calculate payment state, or infer booking permissions.
//
// All requests use the authenticated API client.
// =============================================================================

export class JourneyManagementBookingsApi {
  private constructor() {}

  // ===========================================================================
  // Journey Booking Collection
  // ===========================================================================

  /**
   * Retrieves bookings associated with the specified Journey.
   *
   * The backend enforces the booking:read permission.
   */
  public static getByJourney(
    journeyPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBooking[]> {
    return authenticatedApiClient.get<ProviderJourneyBooking[]>(
      JOURNEY_MANAGEMENT_ENDPOINTS.bookings.byJourney(journeyPublicId),
      options,
    );
  }

  // ===========================================================================
  // Journey Booking Detail
  // ===========================================================================

  /**
   * Retrieves the detailed representation of a Journey Booking.
   *
   * The backend returns the booking detail response envelope, rather than
   * a bare booking record.
   */
  public static getDetail(
    journeyBookingPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyBookingDetailResponse> {
    return authenticatedApiClient.get<ProviderJourneyBookingDetailResponse>(
      JOURNEY_MANAGEMENT_ENDPOINTS.bookings.detail(
        journeyBookingPublicId,
      ),
      options,
    );
  }
}
