
/**
 * sisiMove — Admin Platform Ownership Status API
 *
 * Retrieves the ownership status and summary counters.
 *
 * Responsibilities:
 * - Retrieve the current platform ownership status.
 * - Map the API response into the frontend status model.
 *
 * Security boundaries:
 * - Does not establish or modify platform ownership.
 * - Does not implement authentication or HTTP transport.
 * - Delegates requests to the authenticated API client.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type {
  AdminPlatformOwnershipStatusModel,
} from '../models';

import {
  mapAdminPlatformOwnershipStatus,
} from '../mappers';

import {
  ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS,
} from './admin-platform-ownership.endpoints';

// =============================================================================
// API
// =============================================================================

export class AdminPlatformOwnershipStatusApi {
  /**
   * Retrieve the current ownership status.
   *
   * GET /platform-ownership/status
   */
  public async getStatus(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipStatusModel> {
    const response =
      await authenticatedApiClient.get<AdminPlatformOwnershipStatusModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.OWNERSHIP.STATUS,
        options,
      );

    return mapAdminPlatformOwnershipStatus(response);
  }
}

// =============================================================================
// Singleton
// =============================================================================

export const adminPlatformOwnershipStatusApi =
  new AdminPlatformOwnershipStatusApi();
