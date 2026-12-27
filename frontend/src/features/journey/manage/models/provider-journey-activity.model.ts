// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-activity.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Activity Model
//
// Responsibilities:
// - represent journey activity summaries;
// - expose aggregate activity counts;
// - represent individual journey activity entries;
// - provide a consistent contract for the activity timeline.
//
// Architectural rules:
// - Activity summaries are not event records.
// - Boarding events retain their identity in the Boarding bounded context.
// - Booking events retain their identity in the Booking bounded context.
// - Do not infer event records from aggregate counts.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Journey Activity Summary
// =============================================================================

export interface ProviderJourneyActivitySummary {
  readonly associatedBookingsCount: number;

  readonly participantsCount: number;

  readonly messagesCount: number;

  readonly unreadMessagesCount: number;
}

// =============================================================================
// Journey Activity Entry
// =============================================================================

/**
 * Generic presentation contract for an individual activity item.
 *
 * This is a frontend composition model, not a verified backend event response.
 * Replace or extend it when the actual activity REST response is established.
 */
export interface ProviderJourneyActivityEntry {
  readonly publicId: string;

  readonly journeyPublicId: string;

  readonly type: string;

  readonly title: string;

  readonly description: string | null;

  readonly actorPublicId: string | null;

  readonly occurredAt: Date;

  readonly metadata: Record<string, unknown> | null;
}

// =============================================================================
// Activity Collection
// =============================================================================

export type ProviderJourneyActivityCollection =
  readonly ProviderJourneyActivityEntry[];

// =============================================================================
// Activity Timeline
// =============================================================================

export interface ProviderJourneyActivityTimeline {
  readonly journeyPublicId: string;

  readonly summary: ProviderJourneyActivitySummary;

  readonly entries: ProviderJourneyActivityCollection;
}