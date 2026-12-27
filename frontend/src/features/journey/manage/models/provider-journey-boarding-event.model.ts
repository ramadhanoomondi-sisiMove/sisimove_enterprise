// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-boarding-event.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Event Model
//
// Responsibilities:
// - represent historical Journey Boarding events;
// - expose event and boarding identities;
// - identify the affected member, booking and actor;
// - preserve event occurrence timestamps;
// - expose event metadata without interpreting domain-specific payloads.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Boarding Event
// =============================================================================

export interface ProviderJourneyBoardingEvent {
  // ===========================================================================
  // Identity
  // ===========================================================================

  readonly publicId: string;

  /**
   * Public identifier of the associated Journey Boarding aggregate.
   */
  readonly boardingId: string;

  // ===========================================================================
  // Event Classification
  // ===========================================================================

  readonly type: string;

  // ===========================================================================
  // Event Participants
  // ===========================================================================

  readonly memberPublicId: string | undefined;

  readonly bookingPublicId: string | undefined;

  readonly actorPublicId: string | undefined;

  // ===========================================================================
  // Event Data
  // ===========================================================================

  readonly occurredAt: Date;

  readonly metadata: Record<string, unknown> | undefined;

  // ===========================================================================
  // Audit
  // ===========================================================================

  readonly createdAt: Date;
}

// =============================================================================
// Collection
// =============================================================================

export type ProviderJourneyBoardingEventCollection =
  readonly ProviderJourneyBoardingEvent[];

// =============================================================================
// Identity
// =============================================================================

export interface ProviderJourneyBoardingEventIdentity {
  readonly publicId: string;

  readonly boardingId: string;
}