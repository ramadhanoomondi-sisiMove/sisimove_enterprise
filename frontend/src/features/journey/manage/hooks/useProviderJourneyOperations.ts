
/* -----------------------------------------------------------------------------
 * Path:
 * src/features/provider/journey-management/hooks/useProviderJourneyOperations.ts
 *
 * sisiMove — Provider Journey Operations Hook
 *
 * Responsibilities:
 * - compose the provider's Journey operations workspace;
 * - coordinate Journey activity, Booking and Boarding data;
 * - expose Journey lifecycle information;
 * - expose backend-provided capabilities when a source is connected;
 * - expose conversations and activity timeline entries;
 * - provide section-level loading and error states;
 * - provide one refresh operation for the complete workspace.
 *
 * Architectural rules:
 * - This hook composes existing hooks; it does not call REST endpoints.
 * - Journey, Booking, Boarding and Messaging remain separate domains.
 * - Journey Detail is not cast to ProviderJourney.
 * - Capabilities are never inferred from Journey status.
 * - Conversation summaries are not cast to Messaging conversations.
 * - Activity entries retain their source identities.
 *
 * -------------------------------------------------------------------------- */

import {
  useMemo,
} from 'react';

import {
  useProviderJourneyActivity,
  type UseProviderJourneyActivityOptions,
} from './useProviderJourneyActivity';

import type {
  ProviderJourneyDetail,
} from '../models/provider-journey-detail.model';

import type {
  ProviderJourneyLifecycle,
} from '../models/provider-journey-lifecycle.model';

import type {
  ProviderJourneyCapabilities,
} from '../models/provider-journey-capabilities.model';

import type {
  ProviderJourneyBookingCollection,
} from '../models/provider-journey-booking.model';

import type {
  ProviderJourneyBoarding,
} from '../models/provider-journey-boarding.model';

import type {
  ProviderJourneyActivitySummary,
  ProviderJourneyActivityCollection,
} from '../models/provider-journey-activity.model';

// =============================================================================
// Operations Workspace
// =============================================================================

/**
 * Actual composition available from the current frontend API contracts.
 *
 * This is intentionally distinct from ProviderJourneyOperations:
 * - journey uses the enriched Journey Detail response;
 * - conversations use Journey Detail conversation summaries;
 * - capabilities remain nullable until a verified source is connected.
 */
export interface ProviderJourneyOperationsWorkspace {
  readonly journeyPublicId: string;

  readonly journey: ProviderJourneyDetail;

  readonly lifecycle: ProviderJourneyLifecycle;

  readonly capabilities: ProviderJourneyCapabilities | null;

  readonly bookings: ProviderJourneyBookingCollection;

  readonly boarding: ProviderJourneyBoarding | null;

  readonly conversations: ProviderJourneyDetail['conversations'];

  readonly activitySummary: ProviderJourneyActivitySummary;

  readonly activities: ProviderJourneyActivityCollection;
}

// =============================================================================
// Loading State
// =============================================================================

export interface ProviderJourneyOperationsLoadingState {
  readonly journey: boolean;

  readonly bookings: boolean;

  readonly boarding: boolean;

  readonly conversations: boolean;

  readonly activities: boolean;
}

// =============================================================================
// Error State
// =============================================================================

export interface ProviderJourneyOperationsErrorState {
  readonly journey: string | null;

  readonly bookings: string | null;

  readonly boarding: string | null;

  readonly conversations: string | null;

  readonly activities: string | null;
}

// =============================================================================
// Hook Options
// =============================================================================

export type UseProviderJourneyOperationsOptions =
  UseProviderJourneyActivityOptions;

// =============================================================================
// Hook Result
// =============================================================================

export interface UseProviderJourneyOperationsResult {
  readonly operations: ProviderJourneyOperationsWorkspace | undefined;

  readonly journey: ProviderJourneyDetail | undefined;

  readonly lifecycle: ProviderJourneyLifecycle | undefined;

  readonly capabilities: ProviderJourneyCapabilities | null;

  readonly bookings: ProviderJourneyBookingCollection;

  readonly boarding: ProviderJourneyBoarding | null;

  readonly conversations:
    | ProviderJourneyDetail['conversations']
    | undefined;

  readonly activitySummary: ProviderJourneyActivitySummary;

  readonly activities: ProviderJourneyActivityCollection;

  readonly loading: ProviderJourneyOperationsLoadingState;

  readonly errors: ProviderJourneyOperationsErrorState;

  readonly isLoading: boolean;

  readonly isFetching: boolean;

  readonly isError: boolean;

  readonly isSuccess: boolean;

  readonly error: Error | null;

  readonly refetch: () => Promise<void>;
}

// =============================================================================
// Constants
// =============================================================================

const EMPTY_BOOKINGS: ProviderJourneyBookingCollection = [];

const EMPTY_ACTIVITIES: ProviderJourneyActivityCollection = [];

const EMPTY_ACTIVITY_SUMMARY: ProviderJourneyActivitySummary = {
  associatedBookingsCount: 0,
  participantsCount: 0,
  messagesCount: 0,
  unreadMessagesCount: 0,
};

// =============================================================================
// Helpers — Error Message
// =============================================================================

function getErrorMessage(
  error: Error | null,
): string | null {
  return error?.message ?? null;
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyOperations(
  journeyPublicId: string,
  options: UseProviderJourneyOperationsOptions = {},
): UseProviderJourneyOperationsResult {
  // ---------------------------------------------------------------------------
  // Activity Composition
  // ---------------------------------------------------------------------------

  const activityQuery = useProviderJourneyActivity(
    journeyPublicId,
    options,
  );

  const {
    journey,
    bookings,
    boarding,
    summary,
    activities,
    isLoading,
    isFetching,
    isError,
    isSuccess,
    error,
    refetch,
  } = activityQuery;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  const lifecycle = useMemo<
    ProviderJourneyLifecycle | undefined
  >(() => {
    if (!journey) {
      return undefined;
    }

    return {
      status: journey.status,
      publishedAt: journey.publishedAt,
      startedAt: journey.startedAt,
      completionRequestedAt: journey.completionRequestedAt,
      completedAt: journey.completedAt,
      cancelledAt: journey.cancelledAt,
      expiredAt: journey.expiredAt,
    };
  }, [journey]);

  // ---------------------------------------------------------------------------
  // Conversations
  // ---------------------------------------------------------------------------

  const conversations = journey?.conversations;

  // ---------------------------------------------------------------------------
  // Capabilities
  // ---------------------------------------------------------------------------

  /**
   * The current Journey Detail model does not expose ProviderJourneyCapabilities.
   *
   * Do not derive these permissions from lifecycle status.
   * Connect the actual backend capability source when available.
   */
  const capabilities: ProviderJourneyCapabilities | null = null;

  // ---------------------------------------------------------------------------
  // Operations Workspace
  // ---------------------------------------------------------------------------

  const operations = useMemo<
    ProviderJourneyOperationsWorkspace | undefined
  >(() => {
    if (!journey || !lifecycle) {
      return undefined;
    }

    return {
      journeyPublicId: journey.publicId,

      journey,

      lifecycle,

      capabilities,

      bookings,

      boarding,

      conversations: journey.conversations,

      activitySummary: summary,

      activities,
    };
  }, [
    journey,
    lifecycle,
    capabilities,
    bookings,
    boarding,
    summary,
    activities,
  ]);

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  const loading = useMemo<
    ProviderJourneyOperationsLoadingState
  >(() => ({
    journey: isLoading && !journey,

    bookings: isLoading && !activityQuery.bookings.length,

    boarding: isLoading && !boarding,

    conversations: isLoading && Boolean(journey),

    activities: isLoading && !activities.length,
  }), [
    isLoading,
    journey,
    activityQuery.bookings.length,
    boarding,
    activities.length,
  ]);

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  const errors = useMemo<
    ProviderJourneyOperationsErrorState
  >(() => {
    const message = getErrorMessage(error);

    return {
      journey: !journey && isError ? message : null,

      bookings: isError && !activityQuery.bookings.length
        ? message
        : null,

      boarding: isError && !boarding
        ? message
        : null,

      conversations: isError && journey
        ? message
        : null,

      activities: isError
        ? message
        : null,
    };
  }, [
    error,
    isError,
    journey,
    boarding,
    activityQuery.bookings.length,
  ]);

  // ---------------------------------------------------------------------------
  // Result
  // ---------------------------------------------------------------------------

  return {
    operations,

    journey,

    lifecycle,

    capabilities,

    bookings: bookings ?? EMPTY_BOOKINGS,

    boarding,

    conversations,

    activitySummary: journey
      ? summary
      : EMPTY_ACTIVITY_SUMMARY,

    activities: activities ?? EMPTY_ACTIVITIES,

    loading,

    errors,

    isLoading,

    isFetching,

    isError,

    isSuccess,

    error,

    refetch,
  };
}
