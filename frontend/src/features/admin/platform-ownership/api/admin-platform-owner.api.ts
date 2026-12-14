
/**
 * sisiMove — Admin Platform Owner API
 *
 * Handles protected platform owner retrieval.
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
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.OWNER,
        options,
      );

    return mapAdminPlatformOwner(response);
  }
}

export const adminPlatformOwnerApi = new AdminPlatformOwnerApi();
