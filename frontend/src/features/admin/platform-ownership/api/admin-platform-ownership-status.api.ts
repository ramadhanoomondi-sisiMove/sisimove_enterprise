
/**
 * sisiMove — Admin Platform Ownership Status API
 *
 * Retrieves the ownership status and summary counters.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type { AdminPlatformOwnershipStatusModel } from '../models';

import { mapAdminPlatformOwnershipStatus } from '../mappers';

import { ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS } from './admin-platform-ownership.endpoints';

export class AdminPlatformOwnershipStatusApi {
  /**
   * Retrieve the current ownership status.
   */
  public async getStatus(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipStatusModel> {
    const response =
      await authenticatedApiClient.get<AdminPlatformOwnershipStatusModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.STATUS,
        options,
      );

    return mapAdminPlatformOwnershipStatus(response);
  }
}

export const adminPlatformOwnershipStatusApi =
  new AdminPlatformOwnershipStatusApi();
