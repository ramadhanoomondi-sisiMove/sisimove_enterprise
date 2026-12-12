
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support API Endpoints
 * -----------------------------------------------------------------------------
 *
 * Centralized endpoint definitions for the Admin Support feature.
 *
 * Responsibilities:
 *
 * - Define the Support Cases API base path.
 * - Define case collection and lookup endpoints.
 * - Define case-specific resource endpoints.
 * - Define case lifecycle and management action endpoints.
 * - Encode public identifiers before including them in URL paths.
 *
 * Architectural boundaries:
 *
 * - This file only defines endpoint paths.
 * - It does not execute HTTP requests.
 * - It does not contain authentication logic.
 * - It does not define request or response DTOs.
 * - HTTP execution belongs to the Support API adapters.
 *
 * Backend controller:
 *
 *   @Controller('support-cases')
 *
 * -----------------------------------------------------------------------------
 */

// =============================================================================
// Base Endpoint
// =============================================================================

/**
 * Base path for Support Case API operations.
 */
export const ADMIN_SUPPORT_BASE_ENDPOINT = '/support-cases';

// =============================================================================
// Identifier Utilities
// =============================================================================

/**
 * Encode a public identifier before using it in a URL path.
 */
const encodePublicId = (publicId: string): string =>
  encodeURIComponent(publicId);

// =============================================================================
// Support Case Collection and Lookup Endpoints
// =============================================================================

/**
 * Endpoints for retrieving Support Case collections and individual cases.
 */
export const ADMIN_SUPPORT_CASE_ENDPOINTS = {
  /**
   * Retrieve all Support Cases.
   *
   * GET /support-cases
   */
  ALL: ADMIN_SUPPORT_BASE_ENDPOINT,

  /**
   * Retrieve a Support Case by its public identifier.
   *
   * GET /support-cases/:supportCasePublicId
   */
  BY_PUBLIC_ID: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/${encodePublicId(supportCasePublicId)}`,

  /**
   * Retrieve Support Cases associated with a requester.
   *
   * GET /support-cases/by-requester/:requesterPublicId
   */
  BY_REQUESTER: (requesterPublicId: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/by-requester/${encodePublicId(requesterPublicId)}`,

  /**
   * Retrieve Support Cases assigned to a specific member.
   *
   * GET /support-cases/by-assignee/:assignedToPublicId
   */
  BY_ASSIGNEE: (assignedToPublicId: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/by-assignee/${encodePublicId(assignedToPublicId)}`,

  /**
   * Retrieve Support Cases associated with a referenced resource.
   *
   * GET /support-cases/by-reference/:referenceType/:referencePublicId
   */
  BY_REFERENCE: (
    referenceType: string,
    referencePublicId: string,
  ) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/by-reference/${encodePublicId(referenceType)}/${encodePublicId(referencePublicId)}`,

  /**
   * Retrieve Support Cases by status.
   *
   * GET /support-cases/by-status/:status
   */
  BY_STATUS: (status: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/by-status/${encodePublicId(status)}`,

  /**
   * Retrieve Support Cases by category.
   *
   * GET /support-cases/by-category/:category
   */
  BY_CATEGORY: (category: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/by-category/${encodePublicId(category)}`,

  /**
   * Retrieve Support Cases by priority.
   *
   * GET /support-cases/by-priority/:priority
   */
  BY_PRIORITY: (priority: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/by-priority/${encodePublicId(priority)}`,
} as const;

// =============================================================================
// Support Case Participant Endpoints
// =============================================================================

/**
 * Endpoints for retrieving and managing Support Case participants.
 */
export const ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS = {
  /**
   * Retrieve participants belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/participants
   */
  ALL: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/participants`,

  /**
   * Add a participant to a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/participants
   */
  CREATE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/participants`,

  /**
   * Remove a participant from a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/participants/:participantPublicId/remove
   */
  REMOVE: (
    supportCasePublicId: string,
    participantPublicId: string,
  ) =>
    `${ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS.ALL(supportCasePublicId)}/${encodePublicId(participantPublicId)}/remove`,
} as const;

// =============================================================================
// Support Case Message Endpoints
// =============================================================================

/**
 * Endpoints for retrieving and managing Support Case messages.
 */
export const ADMIN_SUPPORT_MESSAGE_ENDPOINTS = {
  /**
   * Retrieve messages belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/messages
   */
  ALL: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/messages`,

  /**
   * Create a message in a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/messages
   */
  CREATE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_MESSAGE_ENDPOINTS.ALL(supportCasePublicId)}`,

  /**
   * Edit a Support Case message.
   *
   * POST /support-cases/:supportCasePublicId/messages/:messagePublicId/edit
   */
  EDIT: (
    supportCasePublicId: string,
    messagePublicId: string,
  ) =>
    `${ADMIN_SUPPORT_MESSAGE_ENDPOINTS.ALL(supportCasePublicId)}/${encodePublicId(messagePublicId)}/edit`,

  /**
   * Delete a Support Case message.
   *
   * POST /support-cases/:supportCasePublicId/messages/:messagePublicId/delete
   */
  DELETE: (
    supportCasePublicId: string,
    messagePublicId: string,
  ) =>
    `${ADMIN_SUPPORT_MESSAGE_ENDPOINTS.ALL(supportCasePublicId)}/${encodePublicId(messagePublicId)}/delete`,
} as const;

// =============================================================================
// Support Case Note Endpoints
// =============================================================================

/**
 * Endpoints for retrieving and creating internal Support Case notes.
 */
export const ADMIN_SUPPORT_NOTE_ENDPOINTS = {
  /**
   * Retrieve notes belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/notes
   */
  ALL: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/notes`,

  /**
   * Create a note in a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/notes
   */
  CREATE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_NOTE_ENDPOINTS.ALL(supportCasePublicId)}`,
} as const;

// =============================================================================
// Support Case Evidence Endpoints
// =============================================================================

/**
 * Endpoints for retrieving and submitting Support Case evidence.
 */
export const ADMIN_SUPPORT_EVIDENCE_ENDPOINTS = {
  /**
   * Retrieve evidence belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/evidence
   */
  ALL: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/evidence`,

  /**
   * Submit evidence to a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/evidence
   */
  CREATE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_EVIDENCE_ENDPOINTS.ALL(supportCasePublicId)}`,
} as const;

// =============================================================================
// Support Case Resolution Endpoints
// =============================================================================

/**
 * Endpoints for retrieving and creating Support Case resolutions.
 */
export const ADMIN_SUPPORT_RESOLUTION_ENDPOINTS = {
  /**
   * Retrieve the resolution belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/resolution
   */
  BY_CASE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/resolution`,

  /**
   * Create a resolution for a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/resolution
   */
  CREATE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/resolution`,
} as const;

// =============================================================================
// Support Case Management Action Endpoints
// =============================================================================

/**
 * Endpoints for Support Case assignment, classification, and lifecycle actions.
 *
 * These operations use POST because that is what the backend controller
 * defines for these actions.
 */
export const ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS = {
  /**
   * Assign a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/assign
   */
  ASSIGN: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/assign`,

  /**
   * Remove the current assignment from a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/unassign
   */
  UNASSIGN: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/unassign`,

  /**
   * Change the priority of a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/priority
   */
  CHANGE_PRIORITY: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/priority`,

  /**
   * Change the category of a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/category
   */
  CHANGE_CATEGORY: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/category`,

  /**
   * Start working on a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/start
   */
  START: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/start`,

  /**
   * Mark a Support Case as waiting for the member.
   *
   * POST /support-cases/:supportCasePublicId/wait-for-member
   */
  WAIT_FOR_MEMBER: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/wait-for-member`,

  /**
   * Mark a Support Case as waiting for an internal action.
   *
   * POST /support-cases/:supportCasePublicId/wait-for-internal-action
   */
  WAIT_FOR_INTERNAL_ACTION: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/wait-for-internal-action`,

  /**
   * Resolve a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/resolve
   */
  RESOLVE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/resolve`,

  /**
   * Close a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/close
   */
  CLOSE: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/close`,

  /**
   * Cancel a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/cancel
   */
  CANCEL: (supportCasePublicId: string) =>
    `${ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId)}/cancel`,
} as const;

// =============================================================================
// Support Case Creation Endpoints
// =============================================================================

/**
 * Endpoints for creating Support Cases.
 */
export const ADMIN_SUPPORT_CASE_CREATION_ENDPOINTS = {
  /**
   * Create a Support Case.
   *
   * POST /support-cases
   */
  CREATE: ADMIN_SUPPORT_BASE_ENDPOINT,

  /**
   * Create a Support Case from a journey.
   *
   * POST /support-cases/journeys/:journeyPublicId
   */
  CREATE_FROM_JOURNEY: (journeyPublicId: string) =>
    `${ADMIN_SUPPORT_BASE_ENDPOINT}/journeys/${encodePublicId(journeyPublicId)}`,
} as const;

// =============================================================================
// Combined Endpoint Registry
// =============================================================================

/**
 * Central endpoint registry for the Admin Support API.
 *
 * Individual endpoint groups remain separately importable by API adapters.
 */
export const ADMIN_SUPPORT_ENDPOINTS = {
  BASE: ADMIN_SUPPORT_BASE_ENDPOINT,
  CASES: ADMIN_SUPPORT_CASE_ENDPOINTS,
  CASE_CREATION: ADMIN_SUPPORT_CASE_CREATION_ENDPOINTS,
  CASE_ACTIONS: ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS,
  PARTICIPANTS: ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS,
  MESSAGES: ADMIN_SUPPORT_MESSAGE_ENDPOINTS,
  NOTES: ADMIN_SUPPORT_NOTE_ENDPOINTS,
  EVIDENCE: ADMIN_SUPPORT_EVIDENCE_ENDPOINTS,
  RESOLUTIONS: ADMIN_SUPPORT_RESOLUTION_ENDPOINTS,
} as const;
