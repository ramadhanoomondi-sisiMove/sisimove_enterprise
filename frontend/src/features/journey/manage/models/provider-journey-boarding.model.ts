// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-boarding.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Model
//
// Responsibilities:
// - represent the Journey Boarding aggregate REST response;
// - expose boarding identity and journey association;
// - represent boarding lifecycle timestamps;
// - include participant and historical event collections;
// - preserve the backend response structure.
//
// Important:
// - publicId identifies the Journey Boarding aggregate.
// - journeyId identifies the associated Journey.
// - These identifiers must never be treated as interchangeable.
//
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyBoardingParticipant,
} from './provider-journey-boarding-participant.model';

import type {
  ProviderJourneyBoardingEvent,
} from './provider-journey-boarding-event.model';

// =============================================================================
// Journey Boarding
// =============================================================================

export interface ProviderJourneyBoarding {
  // ===========================================================================
  // Identity
  // ===========================================================================

  readonly publicId: string;

  /**
   * Public identifier of the associated Journey.
   */
  readonly journeyId: string;

  readonly providerPublicId: string;

  // ===========================================================================
  // Lifecycle
  // ===========================================================================

  readonly status: string;

  readonly boardingStartedAt: Date | undefined;

  readonly journeyStartedAt: Date | undefined;

  readonly cancelledAt: Date | undefined;

  readonly version: number;

  // ===========================================================================
  // Aggregate-owned Collections
  // ===========================================================================

  readonly participants: readonly ProviderJourneyBoardingParticipant[];

  readonly events: readonly ProviderJourneyBoardingEvent[];

  // ===========================================================================
  // Audit
  // ===========================================================================

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// =============================================================================
// Collection
// =============================================================================

export type ProviderJourneyBoardingCollection =
  readonly ProviderJourneyBoarding[];

// =============================================================================
// Identity
// =============================================================================

export interface ProviderJourneyBoardingIdentity {
  readonly publicId: string;

  readonly journeyId: string;

  readonly providerPublicId: string;
}