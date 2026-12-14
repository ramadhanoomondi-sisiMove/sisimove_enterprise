
/**
 * sisiMove — Admin Platform Ownership API Facade
 *
 * Unified API entry point for Admin Platform Ownership.
 *
 * React Query hooks and feature services should use this facade.
 */

import type { RequestOptions } from '@/foundation/http';

import type {
  AdminPlatformOwnershipModel,
  AdminPlatformOwnershipStatusModel,
  AdminPlatformOwnerModel,
  AdminPlatformOwnershipChangeRequestModel,
  AdminPlatformOwnershipAuditEventModel,
} from '../models';

import type {
  AdminPlatformOwnershipChangeRequestPayload,
  AdminPlatformOwnershipRejectRequest,
  AdminPlatformOwnershipCancelRequest,
  AdminPlatformOwnershipCompleteTransferRequest,
  AdminPlatformOwnershipInitiateRecoveryRequest,
  AdminPlatformOwnershipCompleteRecoveryRequest,
} from '../types';

import { adminPlatformOwnershipApi } from './admin-platform-ownership.api';

export class AdminPlatformOwnershipApiFacade {
  /**
   * Main ownership API and composed resource adapters.
   */
  public readonly ownership = adminPlatformOwnershipApi;

  public readonly owner = adminPlatformOwnershipApi.owner;

  public readonly status = adminPlatformOwnershipApi.status;

  public readonly changeRequests =
    adminPlatformOwnershipApi.changeRequests;

  public readonly auditEvents =
    adminPlatformOwnershipApi.auditEvents;

  // ---------------------------------------------------------------------------
  // Ownership aggregate
  // ---------------------------------------------------------------------------

  public getOwnership(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipModel> {
    return this.ownership.getOwnership(options);
  }

  public initializeOwnership(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnerModel> {
    return this.ownership.initializeOwnership(options);
  }

  // ---------------------------------------------------------------------------
  // Owner
  // ---------------------------------------------------------------------------

  public getOwner(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnerModel> {
    return this.owner.getOwner(options);
  }

  // ---------------------------------------------------------------------------
  // Ownership status
  // ---------------------------------------------------------------------------

  public getStatus(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipStatusModel> {
    return this.status.getStatus(options);
  }

  // ---------------------------------------------------------------------------
  // Change requests
  // ---------------------------------------------------------------------------

  public getChangeRequests(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel[]> {
    return this.changeRequests.getChangeRequests(options);
  }

  public getChangeRequest(
    publicId: string,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.getChangeRequest(publicId, options);
  }

  public requestOwnershipChange(
    payload: AdminPlatformOwnershipChangeRequestPayload,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.requestOwnershipChange(payload, options);
  }

  public approveChangeRequest(
    publicId: string,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.approveChangeRequest(publicId, options);
  }

  public rejectChangeRequest(
    publicId: string,
    payload: AdminPlatformOwnershipRejectRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.rejectChangeRequest(
      publicId,
      payload,
      options,
    );
  }

  public cancelChangeRequest(
    publicId: string,
    payload: AdminPlatformOwnershipCancelRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.cancelChangeRequest(
      publicId,
      payload,
      options,
    );
  }

  public completeOwnershipTransfer(
    publicId: string,
    payload: AdminPlatformOwnershipCompleteTransferRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.completeOwnershipTransfer(
      publicId,
      payload,
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Audit events
  // ---------------------------------------------------------------------------

  public getAuditEvents(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipAuditEventModel[]> {
    return this.auditEvents.getAuditEvents(options);
  }

  // ---------------------------------------------------------------------------
  // Recovery
  // ---------------------------------------------------------------------------

  public initiateRecovery(
    payload: AdminPlatformOwnershipInitiateRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<void> {
    return this.ownership.initiateRecovery(payload, options);
  }

  public completeRecovery(
    payload: AdminPlatformOwnershipCompleteRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipModel> {
    return this.ownership.completeRecovery(payload, options);
  }
}

export const adminPlatformOwnershipApiFacade =
  new AdminPlatformOwnershipApiFacade();
