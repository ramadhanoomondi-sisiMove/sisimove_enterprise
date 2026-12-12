
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Evidence API
 * -----------------------------------------------------------------------------
 *
 * Handles support case evidence-related HTTP requests.
 *
 * Responsibilities:
 *
 * - Retrieve all evidence belonging to a support case.
 * - Add evidence to a support case.
 * - Map backend responses into frontend domain models.
 *
 * Important:
 *
 * - All requests use the shared authenticated API client.
 * - The backend derives the submitting member from the authenticated identity.
 * - Adding evidence returns the updated support case aggregate.
 *
 * -------------------------------------------------------------------------- */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_SUPPORT_EVIDENCE_ENDPOINTS,
} from './admin-support.endpoints';

import {
  AdminSupportCaseMapper,
  AdminSupportEvidenceMapper,
} from '../mappers';

import type {
  AdminSupportCase,
  AdminSupportEvidence,
} from '../models';

import type {
  AdminSupportCaseResponse,
  AdminSupportEvidenceResponse,
} from '../types/admin-support-response.types';

// =============================================================================
// Request Contracts
// =============================================================================

/**
 * Request payload for adding evidence to a support case.
 *
 * The submitting member identity is resolved by the backend from the
 * authenticated request context.
 */
export interface AddAdminSupportEvidenceRequest {
  readonly assetId: string;
  readonly description?: string;
}

// =============================================================================
// Admin Support Evidence API
// =============================================================================

/**
 * Provides API operations for support case evidence.
 */
export class AdminSupportEvidenceApi {
  // ---------------------------------------------------------------------------
  // Retrieve Evidence
  // ---------------------------------------------------------------------------

  /**
   * Retrieves all evidence belonging to a support case.
   *
   * @param supportCasePublicId - Public ID of the support case.
   * @returns The mapped support case evidence records.
   */
  async getAll(
    supportCasePublicId: string,
  ): Promise<AdminSupportEvidence[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportEvidenceResponse[]>(
        ADMIN_SUPPORT_EVIDENCE_ENDPOINTS.ALL(supportCasePublicId),
      );

    return AdminSupportEvidenceMapper.toModels(response);
  }

  // ---------------------------------------------------------------------------
  // Add Evidence
  // ---------------------------------------------------------------------------

  /**
   * Adds evidence to a support case.
   *
   * @param supportCasePublicId - Public ID of the support case.
   * @param request - Evidence creation payload.
   * @returns The updated support case aggregate.
   */
  async add(
    supportCasePublicId: string,
    request: AddAdminSupportEvidenceRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_EVIDENCE_ENDPOINTS.CREATE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }
}

// =============================================================================
// API Singleton
// =============================================================================

/**
 * Shared admin support evidence API instance.
 */
export const adminSupportEvidenceApi = new AdminSupportEvidenceApi();
