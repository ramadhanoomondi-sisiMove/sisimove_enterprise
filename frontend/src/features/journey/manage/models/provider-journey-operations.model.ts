
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-operations.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Operations Model
//
// Responsibilities:
// - represent the provider's journey operations workspace;
// - group operational information under one journey identity;
// - expose booking, boarding, messaging and activity sections;
// - keep individual bounded-context contracts independent.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourney,
} from './provider-journey.model';

import type {
  ProviderJourneyLifecycle,
} from './provider-journey-lifecycle.model';

import type {
  ProviderJourneyCapabilities,
} from './provider-journey-capabilities.model';

import type {
  ProviderJourneyBookingCollection,
} from './provider-journey-booking.model';

import type {
  ProviderJourneyBoarding,
} from './provider-journey-boarding.model';

import type {
  ProviderJourneyMessageCollection,
} from './provider-journey-message.model';

import type {
  ProviderJourneyActivitySummary,
  ProviderJourneyActivityCollection,
} from './provider-journey-activity.model';

// =============================================================================
// Journey Operations
// =============================================================================

export interface ProviderJourneyOperations {
  /**
   * Public identifier anchoring the complete operations workspace.
   */
  readonly journeyPublicId: string;

  /**
   * Main journey information.
   */
  readonly journey: ProviderJourney;

  /**
   * Current lifecycle state and timestamps.
   */
  readonly lifecycle: ProviderJourneyLifecycle;

  /**
   * Backend-provided provider capabilities.
   */
  readonly capabilities: ProviderJourneyCapabilities;

  /**
   * Journey booking records.
   */
  readonly bookings: ProviderJourneyBookingCollection;

  /**
   * Journey Boarding aggregate, when available.
   */
  readonly boarding: ProviderJourneyBoarding | null;

  /**
   * Conversations and messages associated with the journey.
   */
  readonly conversations: ProviderJourneyMessageCollection;

  /**
   * Aggregate activity counts.
   */
  readonly activitySummary: ProviderJourneyActivitySummary;

  /**
   * Individual activity timeline entries.
   */
  readonly activities: ProviderJourneyActivityCollection;
}

// =============================================================================
// Operations Loading State
// =============================================================================

export interface ProviderJourneyOperationsLoadingState {
  readonly journey: boolean;
  readonly bookings: boolean;
  readonly boarding: boolean;
  readonly conversations: boolean;
  readonly activities: boolean;
}

// =============================================================================
// Operations Error State
// =============================================================================

export interface ProviderJourneyOperationsErrorState {
  readonly journey: string | null;
  readonly bookings: string | null;
  readonly boarding: string | null;
  readonly conversations: string | null;
  readonly activities: string | null;
}
