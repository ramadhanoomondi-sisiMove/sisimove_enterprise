
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support API
 * -----------------------------------------------------------------------------
 *
 * Central export point for the Admin Support API layer.
 *
 * Responsibilities:
 *
 * - Expose support case API operations.
 * - Expose participant API operations.
 * - Expose message API operations.
 * - Expose note API operations.
 * - Expose evidence API operations.
 * - Expose resolution API operations.
 *
 * This file does not implement HTTP requests.
 * Each API adapter owns its respective request and response mapping logic.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Support Cases API
// =============================================================================

export {
  AdminSupportCasesApi,
  adminSupportCasesApi,
} from './admin-support-cases.api';

// =============================================================================
// Support Participants API
// =============================================================================

export {
  AdminSupportParticipantsApi,
  adminSupportParticipantsApi,
} from './admin-support-participants.api';

// =============================================================================
// Support Messages API
// =============================================================================

export {
  AdminSupportMessagesApi,
  adminSupportMessagesApi,
} from './admin-support-messages.api';

// =============================================================================
// Support Notes API
// =============================================================================

export {
  AdminSupportNotesApi,
  adminSupportNotesApi,
} from './admin-support-notes.api';

// =============================================================================
// Support Evidence API
// =============================================================================

export {
  AdminSupportEvidenceApi,
  adminSupportEvidenceApi,
} from './admin-support-evidence.api';

// =============================================================================
// Support Resolutions API
// =============================================================================

export {
  AdminSupportResolutionsApi,
  adminSupportResolutionsApi,
} from './admin-support-resolutions.api';

// =============================================================================
// API Request Contracts
// =============================================================================

export type {
  AddAdminSupportParticipantRequest,
  RemoveAdminSupportParticipantRequest,
} from './admin-support-participants.api';

export type {
  AddAdminSupportMessageRequest,
  EditAdminSupportMessageRequest,
  DeleteAdminSupportMessageRequest,
} from './admin-support-messages.api';

export type {
  AddAdminSupportNoteRequest,
} from './admin-support-notes.api';

export type {
  AddAdminSupportEvidenceRequest,
} from './admin-support-evidence.api';

export type {
  CreateAdminSupportResolutionRequest,
} from './admin-support-resolutions.api';
