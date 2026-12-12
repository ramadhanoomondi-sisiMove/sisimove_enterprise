
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support API Facade
 * -----------------------------------------------------------------------------
 *
 * Central facade for the Admin Support API layer.
 *
 * Responsibilities:
 *
 * - Provide unified access to support case operations.
 * - Provide unified access to participant operations.
 * - Provide unified access to message operations.
 * - Provide unified access to note operations.
 * - Provide unified access to evidence operations.
 * - Provide unified access to resolution operations.
 *
 * The facade delegates all HTTP operations to their respective API adapters.
 * It does not implement request handling or response mapping.
 *
 * -------------------------------------------------------------------------- */

import {
  adminSupportCasesApi,
  adminSupportParticipantsApi,
  adminSupportMessagesApi,
  adminSupportNotesApi,
  adminSupportEvidenceApi,
  adminSupportResolutionsApi,
} from './admin-support.api';

// =============================================================================
// Admin Support API Facade
// =============================================================================

/**
 * Provides a unified interface to all Admin Support API adapters.
 */
export class AdminSupportApiFacade {
  // ---------------------------------------------------------------------------
  // Support Cases
  // ---------------------------------------------------------------------------

  /**
   * Support case operations.
   */
  public readonly cases = adminSupportCasesApi;

  // ---------------------------------------------------------------------------
  // Support Participants
  // ---------------------------------------------------------------------------

  /**
   * Support case participant operations.
   */
  public readonly participants = adminSupportParticipantsApi;

  // ---------------------------------------------------------------------------
  // Support Messages
  // ---------------------------------------------------------------------------

  /**
   * Support case message operations.
   */
  public readonly messages = adminSupportMessagesApi;

  // ---------------------------------------------------------------------------
  // Support Notes
  // ---------------------------------------------------------------------------

  /**
   * Support case note operations.
   */
  public readonly notes = adminSupportNotesApi;

  // ---------------------------------------------------------------------------
  // Support Evidence
  // ---------------------------------------------------------------------------

  /**
   * Support case evidence operations.
   */
  public readonly evidence = adminSupportEvidenceApi;

  // ---------------------------------------------------------------------------
  // Support Resolutions
  // ---------------------------------------------------------------------------

  /**
   * Support case resolution operations.
   */
  public readonly resolutions = adminSupportResolutionsApi;
}

// =============================================================================
// API Facade Singleton
// =============================================================================

/**
 * Shared Admin Support API facade instance.
 */
export const adminSupportApiFacade = new AdminSupportApiFacade();
