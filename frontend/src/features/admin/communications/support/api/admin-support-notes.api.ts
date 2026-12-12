
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Notes API
 * -----------------------------------------------------------------------------
 *
 * Handles support case note-related HTTP requests.
 *
 * Responsibilities:
 *
 * - Retrieve all notes belonging to a support case.
 * - Add a note to a support case.
 * - Map backend responses into frontend domain models.
 *
 * Important:
 *
 * - All requests use the shared authenticated API client.
 * - The backend derives the note author from the authenticated identity.
 * - Adding a note returns the updated support case aggregate.
 *
 * -------------------------------------------------------------------------- */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_SUPPORT_NOTE_ENDPOINTS,
} from './admin-support.endpoints';

import {
  AdminSupportCaseMapper,
  AdminSupportNoteMapper,
} from '../mappers';

import type {
  AdminSupportCase,
  AdminSupportNote,
} from '../models';

import type {
  AdminSupportCaseResponse,
  AdminSupportNoteResponse,
} from '../types/admin-support-response.types';

// =============================================================================
// Request Contracts
// =============================================================================

/**
 * Request payload for adding a note to a support case.
 *
 * The author identity is resolved by the backend from the authenticated
 * request context.
 */
export interface AddAdminSupportNoteRequest {
  readonly content: string;
}

// =============================================================================
// Admin Support Notes API
// =============================================================================

/**
 * Provides API operations for support case notes.
 */
export class AdminSupportNotesApi {
  // ---------------------------------------------------------------------------
  // Retrieve Notes
  // ---------------------------------------------------------------------------

  /**
   * Retrieves all notes belonging to a support case.
   *
   * @param supportCasePublicId - Public ID of the support case.
   * @returns The mapped support case notes.
   */
  async getAll(
    supportCasePublicId: string,
  ): Promise<AdminSupportNote[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportNoteResponse[]>(
        ADMIN_SUPPORT_NOTE_ENDPOINTS.ALL(supportCasePublicId),
      );

    return AdminSupportNoteMapper.toModels(response);
  }

  // ---------------------------------------------------------------------------
  // Add Note
  // ---------------------------------------------------------------------------

  /**
   * Adds a note to a support case.
   *
   * The backend identifies the author using the authenticated identity.
   *
   * @param supportCasePublicId - Public ID of the support case.
   * @param request - Note creation payload.
   * @returns The updated support case aggregate.
   */
  async add(
    supportCasePublicId: string,
    request: AddAdminSupportNoteRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_NOTE_ENDPOINTS.CREATE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }
}

// =============================================================================
// API Singleton
// =============================================================================

/**
 * Shared admin support notes API instance.
 */
export const adminSupportNotesApi = new AdminSupportNotesApi();
