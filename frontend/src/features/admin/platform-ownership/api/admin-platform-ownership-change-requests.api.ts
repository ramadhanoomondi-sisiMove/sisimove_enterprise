
/**
 * sisiMove — Admin Platform Ownership Change Requests API
 *
 * Handles ownership change request operations.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type { AdminPlatformOwnershipChangeRequestModel } from '../models';

import type {
  AdminPlatformOwnershipChangeRequestPayload,
  AdminPlatformOwnershipRejectRequest,
  AdminPlatformOwnershipCancelRequest,
  AdminPlatformOwnershipCompleteTransferRequest,
} from '../types';

import { mapAdminPlatformOwnershipChangeRequest } from '../mappers';

import { ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS } from './admin-platform-ownership.endpoints';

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
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUESTS,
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
      await authenticatedApiClient.get<AdminPlatformOwnershipChangeRequestModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CHANGE_REQUEST(publicId),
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
      await authenticatedApiClient.post<AdminPlatformOwnershipChangeRequestModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.REQUEST_CHANGE,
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
      await authenticatedApiClient.post<AdminPlatformOwnershipChangeRequestModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.APPROVE_CHANGE_REQUEST(publicId),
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
      await authenticatedApiClient.post<AdminPlatformOwnershipChangeRequestModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.REJECT_CHANGE_REQUEST(publicId),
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
      await authenticatedApiClient.post<AdminPlatformOwnershipChangeRequestModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.CANCEL_CHANGE_REQUEST(publicId),
        payload,
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }

  /**
   * Complete an approved ownership transfer.
   *
   * This is a protected exceptional operation. Backend authorization
   * and ownership-protection checks remain mandatory.
   */
  public async completeOwnershipTransfer(
    publicId: string,
    payload: AdminPlatformOwnershipCompleteTransferRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    const response =
      await authenticatedApiClient.post<AdminPlatformOwnershipChangeRequestModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.COMPLETE_TRANSFER(publicId),
        payload,
        options,
      );

    return mapAdminPlatformOwnershipChangeRequest(response);
  }
}

export const adminPlatformOwnershipChangeRequestsApi =
  new AdminPlatformOwnershipChangeRequestsApi();
