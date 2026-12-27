// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-boarding-participant.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Boarding Participant Model
//
// Responsibilities:
// - represent a participant registered in Journey Boarding;
// - expose participant and boarding identities;
// - represent participant role and boarding status;
// - expose participant lifecycle timestamps;
// - preserve the backend REST response structure.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Boarding Participant
// =============================================================================

export interface ProviderJourneyBoardingParticipant {
  // ===========================================================================
  // Identity
  // ===========================================================================

  readonly publicId: string;

  /**
   * Public identifier of the associated Journey Boarding aggregate.
   */
  readonly boardingId: string;

  readonly memberPublicId: string;

  /**
   * Associated booking public identifier, when available.
   */
  readonly bookingPublicId: string | undefined;

  // ===========================================================================
  // Classification
  // ===========================================================================

  readonly role: string;

  readonly status: string;

  // ===========================================================================
  // Lifecycle
  // ===========================================================================

  readonly expectedAt: Date;

  readonly boardedAt: Date | undefined;

  readonly withdrawnAt: Date | undefined;

  readonly noShowAt: Date | undefined;

  readonly removedAt: Date | undefined;

  // ===========================================================================
  // Audit
  // ===========================================================================

  readonly createdAt: Date;

  readonly updatedAt: Date;
}

// =============================================================================
// Collection
// =============================================================================

export type ProviderJourneyBoardingParticipantCollection =
  readonly ProviderJourneyBoardingParticipant[];

// =============================================================================
// Identity
// =============================================================================

export interface ProviderJourneyBoardingParticipantIdentity {
  readonly publicId: string;

  readonly boardingId: string;

  readonly memberPublicId: string;

  readonly bookingPublicId: string | undefined;
}