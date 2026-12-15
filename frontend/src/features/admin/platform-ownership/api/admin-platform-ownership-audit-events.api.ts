
/**
 * sisiMove — Admin Platform Ownership Audit Events API
 *
 * Retrieves immutable ownership audit history.
 *
 * Responsibilities:
 * - Retrieve ownership audit events.
 * - Map API responses into frontend audit event models.
 *
 * Security boundaries:
 * - Does not create, update, or delete audit events.
 * - Does not implement authentication or HTTP transport.
 * - Delegates requests to the authenticated API client.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type { AdminPlatformOwnershipAuditEventModel } from '../models';

import { mapAdminPlatformOwnershipAuditEvent } from '../mappers';

import { ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS } from './admin-platform-ownership.endpoints';

export class AdminPlatformOwnershipAuditEventsApi {
  /**
   * Retrieve ownership audit events.
   */
  public async getAuditEvents(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipAuditEventModel[]> {
    const response =
      await authenticatedApiClient.get<
        AdminPlatformOwnershipAuditEventModel[]
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.AUDIT_EVENTS.ALL,
        options,
      );

    return response.map(mapAdminPlatformOwnershipAuditEvent);
  }
}

export const adminPlatformOwnershipAuditEventsApi =
  new AdminPlatformOwnershipAuditEventsApi();
