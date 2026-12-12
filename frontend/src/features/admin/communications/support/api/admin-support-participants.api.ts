
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Participants API
 * -----------------------------------------------------------------------------
 *
 * HTTP adapter for Support Case participant operations.
 *
 * Responsibilities:
 *
 * - Retrieve participants belonging to a Support Case.
 * - Add a participant to a Support Case.
 * - Remove a participant from a Support Case.
 * - Convert participant response objects into frontend models.
 * - Convert updated Support Case responses into frontend models.
 *
 * Architectural boundaries:
 *
 * - All HTTP requests use authenticatedApiClient.
 * - Endpoint paths come from admin-support.endpoints.ts.
 * - Participant response conversion belongs to AdminSupportParticipantMapper.
 * - Updated case response conversion belongs to AdminSupportCaseMapper.
 * - Authentication credentials are managed by the shared HTTP client.
 *
 * Backend controller:
 *
 *   GET  /support-cases/:supportCasePublicId/participants
 *   POST /support-cases/:supportCasePublicId/participants
 *   POST /support-cases/:supportCasePublicId/participants/:participantPublicId/remove
 *
 * -----------------------------------------------------------------------------
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS,
} from './admin-support.endpoints';

import {
  AdminSupportCaseMapper,
} from '../mappers/admin-support-case.mapper';

import {
  AdminSupportParticipantMapper,
} from '../mappers/admin-support-participant.mapper';

import type {
  AdminSupportCase,
} from '../models/admin-support-case.model';

import type {
  AdminSupportParticipant,
} from '../models/admin-support-participant.model';

import type {
  AdminSupportParticipantRole,
} from '../models/enums';

import type {
  AdminSupportCaseResponse,
  AdminSupportParticipantResponse,
} from '../types/admin-support-response.types';

// =============================================================================
// Request Contracts
// =============================================================================

/**
 * Request body for adding a participant to a Support Case.
 *
 * The backend requires:
 *
 * - memberPublicId
 * - role
 */
export interface AddAdminSupportParticipantRequest {
  readonly memberPublicId: string;
  readonly role: AdminSupportParticipantRole;
}

/**
 * Request body for removing a participant from a Support Case.
 *
 * The backend accepts an optional leftAt timestamp.
 */
export interface RemoveAdminSupportParticipantRequest {
  readonly leftAt?: string;
}

// =============================================================================
// API Adapter
// =============================================================================

/**
 * Support Case participants HTTP adapter.
 *
 * Handles participant-specific API operations and maps backend responses
 * into the corresponding frontend models.
 */
export class AdminSupportParticipantsApi {
  // ===========================================================================
  // Participant Queries
  // ===========================================================================

  /**
   * Retrieve participants belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/participants
   */
  public async getAll(
    supportCasePublicId: string,
  ): Promise<AdminSupportParticipant[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportParticipantResponse[]>(
        ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS.ALL(supportCasePublicId),
      );

    return AdminSupportParticipantMapper.toModels(response);
  }

  // ===========================================================================
  // Participant Commands
  // ===========================================================================

  /**
   * Add a participant to a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/participants
   *
   * The backend returns the updated Support Case aggregate.
   */
  public async add(
    supportCasePublicId: string,
    request: AddAdminSupportParticipantRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS.CREATE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Remove a participant from a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/participants/:participantPublicId/remove
   *
   * The backend returns the updated Support Case aggregate.
   */
  public async remove(
    supportCasePublicId: string,
    participantPublicId: string,
    request: RemoveAdminSupportParticipantRequest = {},
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_PARTICIPANT_ENDPOINTS.REMOVE(
          supportCasePublicId,
          participantPublicId,
        ),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }
}

// =============================================================================
// Shared API Instance
// =============================================================================

/**
 * Shared Support Case participants API adapter.
 */
export const adminSupportParticipantsApi =
  new AdminSupportParticipantsApi();
