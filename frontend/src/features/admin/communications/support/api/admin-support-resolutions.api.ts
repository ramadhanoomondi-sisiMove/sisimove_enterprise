
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Resolutions API
 * -----------------------------------------------------------------------------
 *
 * Handles support case resolution-related HTTP requests.
 *
 * Responsibilities:
 *
 * - Retrieve the resolution attached to a support case.
 * - Create a resolution for a support case.
 * - Map backend responses into frontend domain models.
 *
 * Important:
 *
 * - All requests use the shared authenticated API client.
 * - The backend derives the resolving member from the authenticated identity.
 * - Resolution creation returns the updated support case aggregate.
 *
 * -------------------------------------------------------------------------- */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_SUPPORT_RESOLUTION_ENDPOINTS,
} from './admin-support.endpoints';

import {
  AdminSupportCaseMapper,
  AdminSupportResolutionMapper,
} from '../mappers';

import type {
  AdminSupportCase,
  AdminSupportResolution,
} from '../models';

import type {
  AdminSupportCaseResponse,
  AdminSupportResolutionResponse,
} from '../types/admin-support-response.types';

// =============================================================================
// Request Contracts
// =============================================================================

/**
 * Request payload for creating a support case resolution.
 *
 * The resolving member identity is resolved by the backend from the
 * authenticated request context.
 */
export interface CreateAdminSupportResolutionRequest {
  readonly type: string;
  readonly summary: string;
  readonly resolvedAt?: string;
}

// =============================================================================
// Admin Support Resolutions API
// =============================================================================

/**
 * Provides API operations for support case resolutions.
 */
export class AdminSupportResolutionsApi {
  // ---------------------------------------------------------------------------
  // Retrieve Resolution
  // ---------------------------------------------------------------------------

  /**
   * Retrieves the resolution attached to a support case.
   *
   * The backend returns null when the support case has no resolution.
   *
   * @param supportCasePublicId - Public ID of the support case.
   * @returns The mapped resolution, or null when none exists.
   */
  async getByCase(
    supportCasePublicId: string,
  ): Promise<AdminSupportResolution | null> {
    const response =
      await authenticatedApiClient.get<AdminSupportResolutionResponse | null>(
        ADMIN_SUPPORT_RESOLUTION_ENDPOINTS.BY_CASE(supportCasePublicId),
      );

    return response === null
      ? null
      : AdminSupportResolutionMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Create Resolution
  // ---------------------------------------------------------------------------

  /**
   * Creates a resolution for a support case.
   *
   * @param supportCasePublicId - Public ID of the support case.
   * @param request - Resolution creation payload.
   * @returns The updated support case aggregate.
   */
  async create(
    supportCasePublicId: string,
    request: CreateAdminSupportResolutionRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_RESOLUTION_ENDPOINTS.CREATE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }
}

// =============================================================================
// API Singleton
// =============================================================================

/**
 * Shared admin support resolutions API instance.
 */
export const adminSupportResolutionsApi =
  new AdminSupportResolutionsApi();
