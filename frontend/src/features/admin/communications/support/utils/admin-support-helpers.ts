
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Helpers
 * -----------------------------------------------------------------------------
 *
 * Domain-level helper functions for the Admin Support feature.
 *
 * Responsibilities:
 *
 * - Identify Support case lifecycle states.
 * - Determine whether a case is in an active or terminal state.
 * - Safely identify assignment and resolution state.
 * - Provide reusable collection helpers for Support records.
 *
 * Important:
 *
 * Lifecycle flags such as isOpen, isResolved, isClosed and isCancelled
 * originate from the backend response mapper.
 *
 * These helpers consume those values. They do not independently implement
 * backend business rules or authorize case actions.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminSupportCase,
} from '../models/admin-support-case.model';

import type {
  AdminSupportParticipant,
} from '../models/admin-support-participant.model';

// =============================================================================
// Case Lifecycle Helpers
// =============================================================================

/**
 * Determine whether a Support case is open.
 *
 * The backend's isOpen flag is the source of truth.
 */
export function isAdminSupportCaseOpen(
  supportCase: AdminSupportCase,
): boolean {
  return supportCase.isOpen;
}

/**
 * Determine whether a Support case has been resolved.
 */
export function isAdminSupportCaseResolved(
  supportCase: AdminSupportCase,
): boolean {
  return supportCase.isResolved;
}

/**
 * Determine whether a Support case has been closed.
 */
export function isAdminSupportCaseClosed(
  supportCase: AdminSupportCase,
): boolean {
  return supportCase.isClosed;
}

/**
 * Determine whether a Support case has been cancelled.
 */
export function isAdminSupportCaseCancelled(
  supportCase: AdminSupportCase,
): boolean {
  return supportCase.isCancelled;
}

/**
 * Determine whether a Support case has reached a terminal lifecycle state.
 *
 * A terminal case is resolved, closed or cancelled.
 */
export function isAdminSupportCaseTerminal(
  supportCase: AdminSupportCase,
): boolean {
  return (
    supportCase.isResolved ||
    supportCase.isClosed ||
    supportCase.isCancelled
  );
}

/**
 * Determine whether a Support case is currently assigned.
 */
export function isAdminSupportCaseAssigned(
  supportCase: AdminSupportCase,
): boolean {
  return supportCase.isAssigned;
}

/**
 * Determine whether a Support case has a resolution record.
 *
 * This is intentionally separate from isResolved:
 * the backend exposes both lifecycle state and resolution-record presence.
 */
export function hasAdminSupportCaseResolution(
  supportCase: AdminSupportCase,
): boolean {
  return supportCase.hasResolution;
}

// =============================================================================
// Participant Helpers
// =============================================================================

/**
 * Return only active participants from a participant collection.
 *
 * The backend provides isActive as the source of truth.
 */
export function getActiveAdminSupportParticipants(
  participants: AdminSupportParticipant[],
): AdminSupportParticipant[] {
  return participants.filter(
    (participant) => participant.isActive,
  );
}

/**
 * Determine whether a participant collection contains active participants.
 */
export function hasActiveAdminSupportParticipants(
  participants: AdminSupportParticipant[],
): boolean {
  return participants.some(
    (participant) => participant.isActive,
  );
}

/**
 * Find an active participant by member public ID.
 *
 * Returns undefined when no matching active participant exists.
 */
export function findActiveAdminSupportParticipant(
  participants: AdminSupportParticipant[],
  memberPublicId: string,
): AdminSupportParticipant | undefined {
  return participants.find(
    (participant) =>
      participant.memberPublicId === memberPublicId &&
      participant.isActive,
  );
}

// =============================================================================
// Collection Helpers
// =============================================================================

/**
 * Find a Support case by its public ID.
 *
 * Returns undefined when the case is not present in the supplied collection.
 */
export function findAdminSupportCaseByPublicId(
  cases: AdminSupportCase[],
  supportCasePublicId: string,
): AdminSupportCase | undefined {
  return cases.find(
    (supportCase) =>
      supportCase.publicId === supportCasePublicId,
  );
}

/**
 * Return the number of cases in a collection that are currently open.
 */
export function countOpenAdminSupportCases(
  cases: AdminSupportCase[],
): number {
  return cases.filter(
    (supportCase) => supportCase.isOpen,
  ).length;
}

/**
 * Return the number of cases in a collection that have reached a
 * terminal lifecycle state.
 */
export function countTerminalAdminSupportCases(
  cases: AdminSupportCase[],
): number {
  return cases.filter(
    isAdminSupportCaseTerminal,
  ).length;
}
