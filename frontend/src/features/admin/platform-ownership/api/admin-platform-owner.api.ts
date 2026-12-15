
/**
 * sisiMove — Admin Platform Owner API
 *
 * Handles protected platform owner retrieval.
 *
 * Responsibilities:
 * - Retrieve the current platform owner.
 * - Map the API response into the frontend owner model.
 *
 * Security boundaries:
 * - Does not establish or modify platform ownership.
 * - Does not implement authentication or HTTP transport.
 * - Delegates requests to the authenticated API client.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type { AdminPlatformOwnerModel } from '../models';

import { mapAdminPlatformOwner } from '../mappers';

import { ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS } from './admin-platform-ownership.endpoints';

export class AdminPlatformOwnerApi {
  /**
   * Retrieve the current platform owner.
   */
  public async getOwner(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnerModel> {
    const response =
      await authenticatedApiClient.get<AdminPlatformOwnerModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.OWNER.ME,
        options,
      );

    return mapAdminPlatformOwner(response);
  }
}

export const adminPlatformOwnerApi = new AdminPlatformOwnerApi();
