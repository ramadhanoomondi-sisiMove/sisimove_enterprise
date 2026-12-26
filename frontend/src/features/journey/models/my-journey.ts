// -----------------------------------------------------------------------------
// sisiMove — My Journey Model
// -----------------------------------------------------------------------------
//
// Authenticated provider-facing Journey projection.
//
// This is intentionally NOT a mirror of JourneyEntity or JourneyAggregate.
//
// The authenticated "my journeys" boundary exposes the Journey information
// required by the owning provider to prepare, publish, operate and complete
// their journeys.
//
// The model brings together read-only projections from their respective
// bounded contexts. It does not transfer domain ownership between contexts.
//
// Domain ownership:
// - Journey owns journey configuration and lifecycle.
// - Journey Booking owns passenger bookings and booking payments.
// - Journey Boarding owns boarding participants and boarding events.
// - Journey Completion owns completion confirmations and disputes.
// - Journey Settlement owns the settlement lifecycle.
// - Messaging owns conversations, participants and messages.
// - Support owns support cases and their child records.
// - Communication supplies the Journey unread-message count.
//
// The frontend consumes these projections. It does not calculate or
// independently determine domain lifecycle state.
//
// -----------------------------------------------------------------------------

import type { JourneyStatus } from "./journey-status";
import type { JourneyRoute } from "./journey-route";
import type { JourneySchedule } from "./journey-schedule";
import type { JourneyVehicle } from "./journey-vehicle";
import type { JourneyCapacity } from "./journey-capacity";
import type { JourneyPricing } from "./journey-pricing";
import type { JourneyPreferences } from "./journey-preferences";
import type { JourneyAsset } from "./journey-asset";

import type { JourneyBooking } from "@/features/journey-booking";
import type { JourneyBoarding } from "@/features/journey-boarding/models";

// =============================================================================
// Completion Projection
// =============================================================================
//
// Mirrors the Journey Completion REST response.
//
// Completion is a separate aggregate. Its confirmations and disputes are
// included only when the backend supplies the complete completion projection.
//
// -----------------------------------------------------------------------------

export interface MyJourneyCompletionConfirmation {
  readonly publicId: string;
  readonly completionId: string;
  readonly memberPublicId: string;
  readonly bookingPublicId: string | undefined;

  readonly role: string;
  readonly status: string;

  readonly confirmedAt: string;
  readonly withdrawnAt: string | undefined;

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneyCompletionDispute {
  readonly publicId: string;
  readonly completionId: string;
  readonly raisedByPublicId: string;

  readonly reason: string;
  readonly description: string | undefined;
  readonly status: string;

  readonly resolvedByPublicId: string | undefined;
  readonly resolutionSummary: string | undefined;

  readonly openedAt: string;
  readonly resolvedAt: string | undefined;
  readonly rejectedAt: string | undefined;
  readonly withdrawnAt: string | undefined;

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneyCompletion {
  /**
   * Internal completion identifier exposed by the completion response.
   *
   * Use publicId for external resource references.
   */
  readonly id: string;

  readonly publicId: string;
  readonly journeyPublicId: string;
  readonly providerPublicId: string;

  readonly status: string;

  readonly completionRequestedAt: string | undefined;
  readonly confirmedAt: string | undefined;
  readonly disputedAt: string | undefined;
  readonly cancelledAt: string | undefined;

  readonly requiredConfirmations: number;
  readonly confirmedCount: number;
  readonly version: number;

  readonly confirmations: readonly MyJourneyCompletionConfirmation[];
  readonly disputes: readonly MyJourneyCompletionDispute[];

  readonly createdAt: string;
  readonly updatedAt: string;
}

// =============================================================================
// Settlement Projection
// =============================================================================
//
// Mirrors JourneySettlementResponse.
//
// Settlement is a separate aggregate. It is not a child entity of Journey
// or Journey Completion from the frontend's ownership perspective.
//
// -----------------------------------------------------------------------------

export interface MyJourneySettlement {
  readonly publicId: string;

  /**
   * Completion identifier associated with this settlement.
   */
  readonly completionId: string;

  readonly journeyPublicId: string;
  readonly providerPublicId: string;

  /**
   * Financial transaction reference, when one has been assigned.
   */
  readonly financialTransactionPublicId: string | undefined;

  readonly status: string;

  readonly submittedAt: string | undefined;
  readonly processingAt: string | undefined;
  readonly completedAt: string | undefined;
  readonly failedAt: string | undefined;
  readonly heldAt: string | undefined;
  readonly cancelledAt: string | undefined;

  readonly failureReason: string | undefined;
  readonly version: number;

  readonly createdAt: string;
  readonly updatedAt: string;
}

// =============================================================================
// Messaging Projection
// =============================================================================
//
// Mirrors MessagingConversationResponseMapper.
//
// Messaging owns conversations, participants and messages.
//
// The conversation response includes participant projections and message
// collection metadata. It does not embed individual Messaging Message
// responses.
//
// Individual messages remain accessible through the Messaging Message
// resource boundary.
//
// -----------------------------------------------------------------------------

export interface MyJourneyMessagingParticipant {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;
  readonly memberPublicId: string;

  // ---------------------------------------------------------------------------
  // Role
  // ---------------------------------------------------------------------------

  readonly role: string;

  readonly isProvider: boolean;
  readonly isPassenger: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly status: string;

  readonly isActive: boolean;
  readonly hasLeft: boolean;
  readonly isRemoved: boolean;
  readonly isUsable: boolean;

  readonly canBeModified: boolean;
  readonly canLeave: boolean;
  readonly canBeRemoved: boolean;

  readonly canReadMessages: boolean;
  readonly canSendMessages: boolean;

  // ---------------------------------------------------------------------------
  // Membership
  // ---------------------------------------------------------------------------

  readonly joinedAt: string;
  readonly leftAt: string | undefined;
  readonly removedAt: string | undefined;

  // ---------------------------------------------------------------------------
  // Read State
  // ---------------------------------------------------------------------------

  readonly hasReadPosition: boolean;
  readonly lastReadAt: string | undefined;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneyMessagingConversation {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;
  readonly journeyPublicId: string;
  readonly bookingPublicId: string | undefined;

  // ---------------------------------------------------------------------------
  // Conversation
  // ---------------------------------------------------------------------------

  readonly type: string;
  readonly status: string;

  // ---------------------------------------------------------------------------
  // Conversation Type Predicates
  // ---------------------------------------------------------------------------

  readonly isJourneyConversation: boolean;
  readonly isDirectConversation: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Predicates
  // ---------------------------------------------------------------------------

  readonly isActive: boolean;
  readonly isClosed: boolean;
  readonly isUsable: boolean;

  readonly canBeModified: boolean;
  readonly canReceiveMessages: boolean;
  readonly canBeClosed: boolean;

  // ---------------------------------------------------------------------------
  // Booking State
  // ---------------------------------------------------------------------------

  readonly hasBooking: boolean;

  // ---------------------------------------------------------------------------
  // Participant State
  // ---------------------------------------------------------------------------

  readonly participantCount: number;
  readonly hasParticipants: boolean;

  readonly participants: readonly MyJourneyMessagingParticipant[];

  // ---------------------------------------------------------------------------
  // Message State
  // ---------------------------------------------------------------------------

  readonly messageCount: number;
  readonly hasMessages: boolean;

  // ---------------------------------------------------------------------------
  // Message Activity
  // ---------------------------------------------------------------------------

  readonly lastMessageAt: string | undefined;

  // ---------------------------------------------------------------------------
  // Closure
  // ---------------------------------------------------------------------------

  readonly closedAt: string | undefined;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;
  readonly updatedAt: string;
}

// =============================================================================
// Support Case Projection
// =============================================================================
//
// Mirrors SupportCaseResponseMapper.
//
// Support owns the Support Case aggregate and all its child records.
//
// A Support Case can reference a Journey through:
// - referenceType;
// - referencePublicId.
//
// The Journey frontend treats these references as opaque identifiers.
//
// -----------------------------------------------------------------------------

export interface MyJourneySupportCaseParticipant {
  readonly publicId: string;
  readonly memberPublicId: string;

  readonly role: string;

  readonly joinedAt: string;
  readonly leftAt: string | undefined;

  readonly isActive: boolean;
  readonly hasLeft: boolean;

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneySupportCaseMessage {
  readonly publicId: string;
  readonly senderPublicId: string;

  readonly type: string;
  readonly content: string | undefined;
  readonly assetId: string | undefined;

  readonly sentAt: string;
  readonly editedAt: string | undefined;
  readonly deletedAt: string | undefined;

  readonly isEdited: boolean;
  readonly isDeleted: boolean;

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneySupportCaseNote {
  readonly publicId: string;
  readonly authorPublicId: string;

  readonly content: string;

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneySupportCaseEvidence {
  readonly publicId: string;
  readonly submittedByPublicId: string;

  readonly assetId: string;
  readonly description: string | undefined;

  readonly createdAt: string;
}

export interface MyJourneySupportCaseResolution {
  readonly publicId: string;

  readonly type: string;
  readonly summary: string;
  readonly resolvedByPublicId: string;

  readonly resolvedAt: string;

  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface MyJourneySupportCase {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;
  readonly requesterPublicId: string;

  // ---------------------------------------------------------------------------
  // Case
  // ---------------------------------------------------------------------------

  readonly status: string;
  readonly priority: string;
  readonly category: string;

  readonly subject: string;
  readonly description: string | undefined;

  // ---------------------------------------------------------------------------
  // Reference
  // ---------------------------------------------------------------------------

  readonly referenceType: string | undefined;
  readonly referencePublicId: string | undefined;

  // ---------------------------------------------------------------------------
  // Assignment
  // ---------------------------------------------------------------------------

  readonly assignedToPublicId: string | undefined;
  readonly isAssigned: boolean;

  // ---------------------------------------------------------------------------
  // Case Lifecycle
  // ---------------------------------------------------------------------------

  readonly openedAt: string;
  readonly resolvedAt: string | undefined;
  readonly closedAt: string | undefined;
  readonly cancelledAt: string | undefined;

  readonly isResolved: boolean;
  readonly isClosed: boolean;
  readonly isCancelled: boolean;
  readonly isOpen: boolean;

  readonly version: number;

  // ---------------------------------------------------------------------------
  // Participants
  // ---------------------------------------------------------------------------

  readonly participantCount: number;
  readonly hasParticipants: boolean;

  readonly participants: readonly MyJourneySupportCaseParticipant[];

  // ---------------------------------------------------------------------------
  // Messages
  // ---------------------------------------------------------------------------

  readonly messageCount: number;
  readonly hasMessages: boolean;

  readonly messages: readonly MyJourneySupportCaseMessage[];

  // ---------------------------------------------------------------------------
  // Notes
  // ---------------------------------------------------------------------------

  readonly noteCount: number;
  readonly hasNotes: boolean;

  readonly notes: readonly MyJourneySupportCaseNote[];

  // ---------------------------------------------------------------------------
  // Evidence
  // ---------------------------------------------------------------------------

  readonly evidenceCount: number;
  readonly hasEvidence: boolean;

  readonly evidence: readonly MyJourneySupportCaseEvidence[];

  // ---------------------------------------------------------------------------
  // Resolution
  // ---------------------------------------------------------------------------

  readonly hasResolution: boolean;
  readonly resolution: MyJourneySupportCaseResolution | undefined;
}

// =============================================================================
// My Journey
// =============================================================================

export interface MyJourney {
  /**
   * Stable public identifier of the Journey.
   *
   * Used by authenticated Journey management routes and mutation endpoints.
   */
  readonly publicId: string;

  /**
   * Number of unread incoming messages associated with this Journey.
   *
   * Supplied by the backend's authenticated My Journeys response.
   *
   * The frontend consumes this value rather than calculating unread messages
   * from conversation participants or message data.
   */
  readonly unreadMessagesCount: number;

  /**
   * Current Journey lifecycle status.
   */
  readonly status: JourneyStatus;

  // ---------------------------------------------------------------------------
  // Journey Lifecycle
  // ---------------------------------------------------------------------------

  readonly publishedAt: string | null;
  readonly startedAt: string | null;
  readonly completionRequestedAt: string | null;
  readonly completedAt: string | null;
  readonly cancelledAt: string | null;
  readonly expiredAt: string | null;

  // ---------------------------------------------------------------------------
  // Journey Configuration
  // ---------------------------------------------------------------------------

  /**
   * Journey route projection.
   *
   * Nullable because a Journey can exist as a progressively assembled Draft
   * before the required components have been attached.
   */
  readonly route: JourneyRoute | null;

  /**
   * Journey schedule.
   */
  readonly schedule: JourneySchedule | null;

  /**
   * Journey vehicle.
   */
  readonly vehicle: JourneyVehicle | null;

  /**
   * Journey passenger capacity.
   */
  readonly capacity: JourneyCapacity | null;

  /**
   * Journey pricing.
   */
  readonly pricing: JourneyPricing | null;

  /**
   * Optional Journey preferences.
   */
  readonly preferences: JourneyPreferences | null;

  /**
   * Journey-owned asset associations.
   */
  readonly assets: readonly JourneyAsset[];

  // ---------------------------------------------------------------------------
  // Booking
  // ---------------------------------------------------------------------------

  /**
   * Bookings associated with this Journey.
   *
   * Booking-specific commission assessments and payment information
   * are exposed through the JourneyBooking projection.
   */
  readonly bookings: readonly JourneyBooking[];

  // ---------------------------------------------------------------------------
  // Boarding
  // ---------------------------------------------------------------------------

  /**
   * Boarding information, including participants and historical events.
   *
   * Null when no boarding aggregate exists for this Journey.
   */
  readonly boarding: JourneyBoarding | null;

  // ---------------------------------------------------------------------------
  // Completion
  // ---------------------------------------------------------------------------

  /**
   * Completion information.
   *
   * Optional until the authenticated My Journeys backend projection includes
   * the associated Journey Completion aggregate.
   *
   * Null means the backend explicitly returned no completion aggregate.
   */
  readonly completion?: MyJourneyCompletion | null;

  // ---------------------------------------------------------------------------
  // Settlement
  // ---------------------------------------------------------------------------

  /**
   * Settlement information.
   *
   * Optional until the authenticated My Journeys backend projection includes
   * the associated Journey Settlement aggregate.
   *
   * Null means the backend explicitly returned no settlement aggregate.
   */
  readonly settlement?: MyJourneySettlement | null;

  // ---------------------------------------------------------------------------
  // Messaging
  // ---------------------------------------------------------------------------

  /**
   * Messaging conversations associated with this Journey.
   *
   * Optional until the authenticated My Journeys backend projection includes
   * the associated Messaging Conversation responses.
   *
   * An empty array means the backend returned no conversations.
   */
  readonly messagingConversations?: readonly MyJourneyMessagingConversation[];

  // ---------------------------------------------------------------------------
  // Support
  // ---------------------------------------------------------------------------

  /**
   * Support Cases associated with this Journey.
   *
   * These are Support-owned aggregates linked through their reference metadata.
   *
   * Optional until the authenticated My Journeys backend projection includes
   * the associated Support Case responses.
   *
   * An empty array means the backend returned no associated Support Cases.
   */
  readonly supportCases?: readonly MyJourneySupportCase[];

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;
  readonly updatedAt: string;
}