// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Model
// -----------------------------------------------------------------------------
//
// Represents the complete Support Case aggregate exposed by the backend.
//
// -----------------------------------------------------------------------------

import type {
  AdminSupportCaseStatus,
  AdminSupportCasePriority,
  AdminSupportCaseCategory,
} from './enums';

import type {
  AdminSupportParticipant,
} from './admin-support-participant.model';

import type {
  AdminSupportMessage,
} from './admin-support-message.model';

import type {
  AdminSupportNote,
} from './admin-support-note.model';

import type {
  AdminSupportEvidence,
} from './admin-support-evidence.model';

import type {
  AdminSupportResolution,
} from './admin-support-resolution.model';

// =============================================================================
// Model
// =============================================================================

export interface AdminSupportCase {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;
  readonly requesterPublicId: string;

  // ---------------------------------------------------------------------------
  // Case
  // ---------------------------------------------------------------------------

  readonly status: AdminSupportCaseStatus;
  readonly priority: AdminSupportCasePriority;
  readonly category: AdminSupportCaseCategory;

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

  readonly openedAt: Date;
  readonly resolvedAt: Date | undefined;
  readonly closedAt: Date | undefined;
  readonly cancelledAt: Date | undefined;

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
  readonly participants: readonly AdminSupportParticipant[];

  // ---------------------------------------------------------------------------
  // Messages
  // ---------------------------------------------------------------------------

  readonly messageCount: number;
  readonly hasMessages: boolean;
  readonly messages: readonly AdminSupportMessage[];

  // ---------------------------------------------------------------------------
  // Notes
  // ---------------------------------------------------------------------------

  readonly noteCount: number;
  readonly hasNotes: boolean;
  readonly notes: readonly AdminSupportNote[];

  // ---------------------------------------------------------------------------
  // Evidence
  // ---------------------------------------------------------------------------

  readonly evidenceCount: number;
  readonly hasEvidence: boolean;
  readonly evidence: readonly AdminSupportEvidence[];

  // ---------------------------------------------------------------------------
  // Resolution
  // ---------------------------------------------------------------------------

  readonly hasResolution: boolean;
  readonly resolution: AdminSupportResolution | undefined;
}