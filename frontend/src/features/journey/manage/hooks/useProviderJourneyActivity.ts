
// -----------------------------------------------------------------------------
// Path:
// src/features/provider/journey-management/hooks/useProviderJourneyActivity.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Activity Hook
//
// Responsibilities:
// - compose a Journey activity timeline from existing domain APIs;
// - retrieve Journey details and lifecycle timestamps;
// - retrieve associated Booking records;
// - retrieve the Journey Boarding aggregate and its event history;
// - retrieve messages for each Journey conversation;
// - expose aggregate activity counts;
// - preserve domain identities and source timestamps;
// - expose independent React Query loading, error and refresh states.
//
// Architectural rules:
// - No dedicated Activity REST endpoint is assumed.
// - Journey, Booking, Boarding and Messaging remain separate domains.
// - Boarding events retain their original event and boarding identities.
// - Booking lifecycle entries are composed from explicit Booking timestamps;
//   they are not represented as backend Booking event records.
// - Message counts are based on the messages returned by the existing API.
// - Unread message count comes from the Journey detail response.
// - Aggregate counts are never converted into fabricated activity entries.
//
// -----------------------------------------------------------------------------

import {
  useMemo,
} from 'react';

import {
  useQueries,
  useQuery,
} from '@tanstack/react-query';

import {
  JourneyManagementApi,
} from '../api/journey-management.api';

import type {
  ProviderJourneyDetail,
} from '../models/provider-journey-detail.model';

import type {
  ProviderJourneyBooking,
} from '../models/provider-journey-booking.model';

import type {
  ProviderJourneyBoarding,
} from '../models/provider-journey-boarding.model';

import type {
  ProviderJourneyBoardingEvent,
} from '../models/provider-journey-boarding-event.model';

import type {
  ProviderJourneyMessage,
  ProviderJourneyMessageCollection,
} from '../models/provider-journey-message.model';

import type {
  ProviderJourneyActivityEntry,
  ProviderJourneyActivitySummary,
  ProviderJourneyActivityTimeline,
} from '../models/provider-journey-activity.model';

// =============================================================================
// Query Keys
// =============================================================================

const providerJourneyActivityQueryKeys = {
  all: ['provider-journey-activity'] as const,

  journey: (journeyPublicId: string) =>
    [
      ...providerJourneyActivityQueryKeys.all,
      'journey',
      journeyPublicId,
    ] as const,

  bookings: (journeyPublicId: string) =>
    [
      ...providerJourneyActivityQueryKeys.all,
      'bookings',
      journeyPublicId,
    ] as const,

  boarding: (journeyPublicId: string) =>
    [
      ...providerJourneyActivityQueryKeys.all,
      'boarding',
      journeyPublicId,
    ] as const,

  messages: (
    journeyPublicId: string,
    conversationPublicId: string,
  ) =>
    [
      ...providerJourneyActivityQueryKeys.all,
      'messages',
      journeyPublicId,
      conversationPublicId,
    ] as const,
};

// =============================================================================
// Options
// =============================================================================

export interface UseProviderJourneyActivityOptions {
  /**
   * Controls whether the activity queries are enabled.
   *
   * Defaults to true when a Journey public identifier is supplied.
   */
  readonly enabled?: boolean;

  /**
   * React Query stale time for the composed activity sources.
   *
   * Defaults to 30 seconds.
   */
  readonly staleTime?: number;
}

// =============================================================================
// Result
// =============================================================================

export interface UseProviderJourneyActivityResult {
  readonly journey: ProviderJourneyDetail | undefined;

  readonly bookings: readonly ProviderJourneyBooking[];

  readonly boarding: ProviderJourneyBoarding | null;

  readonly messages: readonly ProviderJourneyMessage[];

  readonly timeline: ProviderJourneyActivityTimeline | undefined;

  readonly summary: ProviderJourneyActivitySummary;

  readonly activities: readonly ProviderJourneyActivityEntry[];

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

const DEFAULT_STALE_TIME = 30_000;

const EMPTY_BOOKINGS: readonly ProviderJourneyBooking[] = [];

const EMPTY_SUMMARY: ProviderJourneyActivitySummary = {
  associatedBookingsCount: 0,
  participantsCount: 0,
  messagesCount: 0,
  unreadMessagesCount: 0,
};

// =============================================================================
// Helpers — Error Normalization
// =============================================================================

function toError(value: unknown): Error | null {
  if (value instanceof Error) {
    return value;
  }

  if (typeof value === 'string' && value.trim().length > 0) {
    return new Error(value);
  }

  if (value && typeof value === 'object' && 'message' in value) {
    const message = value.message;

    if (typeof message === 'string' && message.trim().length > 0) {
      return new Error(message);
    }
  }

  return null;
}

// =============================================================================
// Helpers — Date Validation
// =============================================================================

function isValidDate(
  value: Date | null | undefined,
): value is Date {
  return (
    value instanceof Date &&
    !Number.isNaN(value.getTime())
  );
}

// =============================================================================
// Helpers — Activity Entry
// =============================================================================

interface ActivityEntryInput {
  readonly publicId: string;
  readonly journeyPublicId: string;
  readonly type: string;
  readonly title: string;
  readonly description?: string | null;
  readonly actorPublicId?: string | null;
  readonly occurredAt: Date;
  readonly metadata?: Record<string, unknown> | null;
}

function createActivityEntry(
  input: ActivityEntryInput,
): ProviderJourneyActivityEntry {
  return {
    publicId: input.publicId,
    journeyPublicId: input.journeyPublicId,
    type: input.type,
    title: input.title,
    description: input.description ?? null,
    actorPublicId: input.actorPublicId ?? null,
    occurredAt: input.occurredAt,
    metadata: input.metadata ?? null,
  };
}

// =============================================================================
// Helpers — Journey Activity
// =============================================================================

function composeJourneyActivities(
  journey: ProviderJourneyDetail,
): ProviderJourneyActivityEntry[] {
  const entries: ProviderJourneyActivityEntry[] = [];

  const lifecycleEntries = [
    {
      type: 'JOURNEY_CREATED',
      title: 'Journey created',
      occurredAt: journey.createdAt,
    },
    {
      type: 'JOURNEY_PUBLISHED',
      title: 'Journey published',
      occurredAt: journey.publishedAt,
    },
    {
      type: 'JOURNEY_STARTED',
      title: 'Journey started',
      occurredAt: journey.startedAt,
    },
    {
      type: 'JOURNEY_COMPLETION_REQUESTED',
      title: 'Journey completion requested',
      occurredAt: journey.completionRequestedAt,
    },
    {
      type: 'JOURNEY_COMPLETED',
      title: 'Journey completed',
      occurredAt: journey.completedAt,
    },
    {
      type: 'JOURNEY_CANCELLED',
      title: 'Journey cancelled',
      occurredAt: journey.cancelledAt,
    },
    {
      type: 'JOURNEY_EXPIRED',
      title: 'Journey expired',
      occurredAt: journey.expiredAt,
    },
  ] as const;

  for (const item of lifecycleEntries) {
    if (!isValidDate(item.occurredAt)) {
      continue;
    }

    entries.push(
      createActivityEntry({
        publicId: `${journey.publicId}:${item.type}`,
        journeyPublicId: journey.publicId,
        type: item.type,
        title: item.title,
        occurredAt: item.occurredAt,
        metadata: {
          source: 'journey',
          journeyPublicId: journey.publicId,
        },
      }),
    );
  }

  return entries;
}

// =============================================================================
// Helpers — Booking Activity
// =============================================================================

function composeBookingActivities(
  journeyPublicId: string,
  bookings: readonly ProviderJourneyBooking[],
): ProviderJourneyActivityEntry[] {
  const entries: ProviderJourneyActivityEntry[] = [];

  for (const booking of bookings) {
    if (isValidDate(booking.createdAt)) {
      entries.push(
        createActivityEntry({
          publicId: `${booking.publicId}:BOOKING_CREATED`,
          journeyPublicId,
          type: 'BOOKING_CREATED',
          title: 'Booking received',
          description: `${booking.seats} seat(s) requested`,
          occurredAt: booking.createdAt,
          metadata: {
            source: 'booking',
            bookingPublicId: booking.publicId,
            passengerPublicId: booking.passengerPublicId,
            seats: booking.seats,
            status: booking.status,
          },
        }),
      );
    }

    const lifecycleEntries = [
      {
        type: 'BOOKING_CONFIRMED',
        title: 'Booking confirmed',
        occurredAt: booking.confirmedAt,
      },
      {
        type: 'BOOKING_CANCELLED',
        title: 'Booking cancelled',
        occurredAt: booking.cancelledAt,
      },
      {
        type: 'BOOKING_COMPLETED',
        title: 'Booking completed',
        occurredAt: booking.completedAt,
      },
      {
        type: 'BOOKING_EXPIRED',
        title: 'Booking expired',
        occurredAt: booking.expiredAt,
      },
    ] as const;

    for (const item of lifecycleEntries) {
      if (!isValidDate(item.occurredAt)) {
        continue;
      }

      entries.push(
        createActivityEntry({
          publicId: `${booking.publicId}:${item.type}`,
          journeyPublicId,
          type: item.type,
          title: item.title,
          occurredAt: item.occurredAt,
          metadata: {
            source: 'booking',
            bookingPublicId: booking.publicId,
            passengerPublicId: booking.passengerPublicId,
            status: booking.status,
          },
        }),
      );
    }
  }

  return entries;
}

// =============================================================================
// Helpers — Boarding Activity
// =============================================================================

function formatBoardingEventTitle(type: string): string {
  const words = type
    .toLowerCase()
    .split('_')
    .filter(Boolean);

  if (words.length === 0) {
    return 'Boarding activity';
  }

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function composeBoardingActivities(
  journeyPublicId: string,
  events: readonly ProviderJourneyBoardingEvent[],
): ProviderJourneyActivityEntry[] {
  return events
    .filter((event) => isValidDate(event.occurredAt))
    .map((event) =>
      createActivityEntry({
        publicId: event.publicId,
        journeyPublicId,
        type: event.type,
        title: formatBoardingEventTitle(event.type),
        actorPublicId: event.actorPublicId ?? null,
        occurredAt: event.occurredAt,
        metadata: {
          ...(event.metadata ?? {}),
          source: 'boarding',
          boardingId: event.boardingId,
          memberPublicId: event.memberPublicId ?? null,
          bookingPublicId: event.bookingPublicId ?? null,
        },
      }),
    );
}

// =============================================================================
// Helpers — Message Activity
// =============================================================================

function composeMessageActivities(
  journeyPublicId: string,
  messages: readonly ProviderJourneyMessage[],
): ProviderJourneyActivityEntry[] {
  return messages
    .filter(
      (message) =>
        message.isSent &&
        isValidDate(message.sentAt),
    )
    .map((message) =>
      createActivityEntry({
        publicId: message.publicId,
        journeyPublicId,
        type: 'MESSAGE_SENT',
        title: message.isSystem
          ? 'System message'
          : 'Message sent',
        description: message.isText
          ? message.content ?? null
          : message.isImage
            ? 'Image message'
            : message.isFile
              ? 'File message'
              : null,
        actorPublicId: message.senderPublicId,
        occurredAt: message.sentAt,
        metadata: {
          source: 'messaging',
          conversationPublicId: message.conversationPublicId,
          messagePublicId: message.publicId,
          messageType: message.type,
          isSystem: message.isSystem,
          isEdited: message.isEdited,
          isDeleted: message.isDeleted,
          isModerated: message.isModerated,
          assetPublicId: message.assetPublicId ?? null,
        },
      }),
    );
}

// =============================================================================
// Helpers — Timeline Sorting
// =============================================================================

function sortActivities(
  entries: readonly ProviderJourneyActivityEntry[],
): ProviderJourneyActivityEntry[] {
  return [...entries].sort(
    (left, right) =>
      right.occurredAt.getTime() - left.occurredAt.getTime(),
  );
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyActivity(
  journeyPublicId: string,
  options: UseProviderJourneyActivityOptions = {},
): UseProviderJourneyActivityResult {
  const enabled = (
    options.enabled ?? true
  ) && journeyPublicId.trim().length > 0;

  const staleTime = options.staleTime ?? DEFAULT_STALE_TIME;

  // ---------------------------------------------------------------------------
  // Journey Detail
  // ---------------------------------------------------------------------------

  const journeyQuery = useQuery({
    queryKey:
      providerJourneyActivityQueryKeys.journey(journeyPublicId),

    queryFn: () =>
      JourneyManagementApi.journeys.getMyJourneyDetails(
        journeyPublicId,
      ),

    enabled,

    staleTime,
  });

  const journey = journeyQuery.data;

  // ---------------------------------------------------------------------------
  // Bookings
  // ---------------------------------------------------------------------------

  const bookingsQuery = useQuery({
    queryKey:
      providerJourneyActivityQueryKeys.bookings(journeyPublicId),

    queryFn: () =>
      JourneyManagementApi.bookings.getByJourney(
        journeyPublicId,
      ),

    enabled,

    staleTime,
  });

  // ---------------------------------------------------------------------------
  // Boarding
  // ---------------------------------------------------------------------------

  const boardingQuery = useQuery({
    queryKey:
      providerJourneyActivityQueryKeys.boarding(journeyPublicId),

    queryFn: () =>
      JourneyManagementApi.boarding.getByJourney(
        journeyPublicId,
      ),

    enabled,

    staleTime,
  });

  // ---------------------------------------------------------------------------
  // Messages — One Query Per Conversation
  // ---------------------------------------------------------------------------

  const conversations = journey?.conversations ?? [];

  const messageQueries = useQueries({
    queries: conversations.map((conversation) => ({
      queryKey:
        providerJourneyActivityQueryKeys.messages(
          journeyPublicId,
          conversation.publicId,
        ),

      queryFn: () =>
        JourneyManagementApi.messages.getMessages({
          conversationPublicId: conversation.publicId,
        }),

      enabled: enabled && Boolean(journey),

      staleTime,
    })),
  });

  // ---------------------------------------------------------------------------
  // Message Collection
  // ---------------------------------------------------------------------------

  const messages = useMemo<readonly ProviderJourneyMessage[]>(() => {
    const collection: ProviderJourneyMessage[] = [];

    for (const query of messageQueries) {
      const conversationMessages =
        query.data as ProviderJourneyMessageCollection | undefined;

      if (conversationMessages) {
        collection.push(...conversationMessages);
      }
    }

    return collection;
  }, [messageQueries]);

  // ---------------------------------------------------------------------------
  // Activity Timeline
  // ---------------------------------------------------------------------------

  const bookings = bookingsQuery.data ?? EMPTY_BOOKINGS;

  const boarding = boardingQuery.data ?? null;

  const activities = useMemo<
    readonly ProviderJourneyActivityEntry[]
  >(() => {
    if (!journey) {
      return [];
    }

    const entries: ProviderJourneyActivityEntry[] = [
      ...composeJourneyActivities(journey),

      ...composeBookingActivities(
        journeyPublicId,
        bookings,
      ),

      ...composeBoardingActivities(
        journeyPublicId,
        boarding?.events ?? [],
      ),

      ...composeMessageActivities(
        journeyPublicId,
        messages,
      ),
    ];

    return sortActivities(entries);
  }, [
    journey,
    journeyPublicId,
    bookings,
    boarding,
    messages,
  ]);

  // ---------------------------------------------------------------------------
  // Activity Summary
  // ---------------------------------------------------------------------------

  const summary = useMemo<ProviderJourneyActivitySummary>(
    () => ({
      associatedBookingsCount: bookings.length,

      participantsCount:
        boarding?.participants.length ?? 0,

      messagesCount: messages.length,

      unreadMessagesCount:
        journey?.unreadMessagesCount ?? 0,
    }),
    [
      bookings.length,
      boarding,
      messages.length,
      journey?.unreadMessagesCount,
    ],
  );

  // ---------------------------------------------------------------------------
  // Timeline Contract
  // ---------------------------------------------------------------------------

  const timeline = useMemo<
    ProviderJourneyActivityTimeline | undefined
  >(() => {
    if (!journey) {
      return undefined;
    }

    return {
      journeyPublicId,
      summary,
      entries: activities,
    };
  }, [
    journey,
    journeyPublicId,
    summary,
    activities,
  ]);

  // ---------------------------------------------------------------------------
  // Query States
  // ---------------------------------------------------------------------------

  const messageQueriesLoading = messageQueries.some(
    (query) => query.isPending,
  );

  const messageQueriesFetching = messageQueries.some(
    (query) => query.isFetching,
  );

  const messageQueriesError = messageQueries.some(
    (query) => query.isError,
  );

  const isLoading =
    journeyQuery.isPending ||
    bookingsQuery.isPending ||
    boardingQuery.isPending ||
    messageQueriesLoading;

  const isFetching =
    journeyQuery.isFetching ||
    bookingsQuery.isFetching ||
    boardingQuery.isFetching ||
    messageQueriesFetching;

  const isError =
    journeyQuery.isError ||
    bookingsQuery.isError ||
    boardingQuery.isError ||
    messageQueriesError;

  const isSuccess =
    Boolean(journey) &&
    journeyQuery.isSuccess &&
    bookingsQuery.isSuccess &&
    boardingQuery.isSuccess &&
    messageQueries.every((query) => query.isSuccess);

  const error =
    toError(journeyQuery.error) ??
    toError(bookingsQuery.error) ??
    toError(boardingQuery.error) ??
    toError(
      messageQueries.find((query) => query.isError)?.error,
    );

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const refetch = async (): Promise<void> => {
    await Promise.all([
      journeyQuery.refetch(),
      bookingsQuery.refetch(),
      boardingQuery.refetch(),
      ...messageQueries.map((query) => query.refetch()),
    ]);
  };

  // ---------------------------------------------------------------------------
  // Result
  // ---------------------------------------------------------------------------

  return {
    journey,

    bookings,

    boarding,

    messages,

    timeline,

    summary: journey ? summary : EMPTY_SUMMARY,

    activities,

    isLoading,

    isFetching,

    isError,

    isSuccess,

    error,

    refetch,
  };
}
