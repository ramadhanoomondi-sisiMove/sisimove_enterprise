
/**
 * sisiMove — Admin Platform Ownership Change Requests API
 *
 * Handles ownership change request operations.
 *
 * Responsibilities:
 * - Retrieve all ownership change requests.
 * - Retrieve an individual ownership change request.
 * - Submit a new ownership change request.
 * - Approve, reject, or cancel an existing request.
 *
 * Security boundaries:
 * - Does not determine the authenticated actor.
 * - Does not independently authorize ownership operations.
 * - Relies on backend authentication, RBAC and Platform Owner checks.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type {
  AdminPlatformOwnershipChangeRequestModel,
} from '../models';

import type {
  AdminPlatformOwnershipChangeRequestPayload,
  AdminPlatformOwnershipRejectRequest,
  AdminPlatformOwnershipCancelRequest,
} from '../types';

import {
  mapAdminPlatformOwnershipChangeRequest,
} from '../mappers';

import {
  ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS,
} from './admin-platform-ownership.endpoints';

export class AdminPlatformOwnershipChangeRequestsApi {
  /**
   * Retrieve all ownership change requests.
   */
  public async getChangeRequests(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel[]> {
    const response =
      await authenticatedApiClient.get<
        AdminPlatformOwnershipChangeRequestModel[]
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUESTS.ALL,
        options,
      );

    return response.map(mapAdminPlatformOwnershipChangeRequest);
  }

  /**
   * Retrieve one ownership change request.
   */
  public async getChangeRequest(
    publicId: string,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    const response =
      await authenticatedApiClient.get<
        AdminPlatformOwnershipChangeRequestModel
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUESTS.BY_PUBLIC_ID(
          publicId,
        ),
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }

  /**
   * Submit an ownership change request.
   */
  public async requestOwnershipChange(
    payload: AdminPlatformOwnershipChangeRequestPayload,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    const response =
      await authenticatedApiClient.post<
        AdminPlatformOwnershipChangeRequestModel
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUESTS.CREATE,
        payload,
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }

  /**
   * Approve an ownership change request.
   *
   * The backend derives the reviewing identity from the authenticated
   * session. The request body is intentionally empty.
   */
  public async approveChangeRequest(
    publicId: string,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    const response =
      await authenticatedApiClient.patch<
        AdminPlatformOwnershipChangeRequestModel
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUEST_ACTIONS.APPROVE(
          publicId,
        ),
        {},
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }

  /**
   * Reject an ownership change request.
   */
  public async rejectChangeRequest(
    publicId: string,
    payload: AdminPlatformOwnershipRejectRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    const response =
      await authenticatedApiClient.patch<
        AdminPlatformOwnershipChangeRequestModel
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUEST_ACTIONS.REJECT(
          publicId,
        ),
        payload,
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }

  /**
   * Cancel an ownership change request.
   */
  public async cancelChangeRequest(
    publicId: string,
    payload: AdminPlatformOwnershipCancelRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    const response =
      await authenticatedApiClient.patch<
        AdminPlatformOwnershipChangeRequestModel
      >(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUEST_ACTIONS.CANCEL(
          publicId,
        ),
        payload,
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }
}

export const adminPlatformOwnershipChangeRequestsApi =
  new AdminPlatformOwnershipChangeRequestsApi();
