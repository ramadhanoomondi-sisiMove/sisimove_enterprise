
/**
 * sisiMove — Admin Platform Ownership API Facade
 *
 * Unified API entry point for Admin Platform Ownership.
 *
 * React Query hooks and feature services should use this facade.
 *
 * Responsibilities:
 * - Expose the ownership aggregate API.
 * - Expose owner and status retrieval.
 * - Expose ownership change request operations.
 * - Expose immutable ownership audit history.
 *
 * Security boundaries:
 * - Does not implement authentication.
 * - Does not independently authorize ownership operations.
 * - Delegates authorization and ownership protection to the backend.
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

  /**
   * Retrieve the platform ownership aggregate.
   */
  public getOwnership(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipModel> {
    return this.ownership.getOwnership(options);
  }

  // ---------------------------------------------------------------------------
  // Owner
  // ---------------------------------------------------------------------------

  /**
   * Retrieve the current platform owner.
   */
  public getOwner(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnerModel> {
    return this.owner.getOwner(options);
  }

  // ---------------------------------------------------------------------------
  // Ownership status
  // ---------------------------------------------------------------------------

  /**
   * Retrieve platform ownership status.
   */
  public getStatus(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipStatusModel> {
    return this.status.getStatus(options);
  }

  // ---------------------------------------------------------------------------
  // Change requests
  // ---------------------------------------------------------------------------

  /**
   * Retrieve all ownership change requests.
   */
  public getChangeRequests(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel[]> {
    return this.changeRequests.getChangeRequests(options);
  }

  /**
   * Retrieve one ownership change request.
   */
  public getChangeRequest(
    publicId: string,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.getChangeRequest(publicId, options);
  }

  /**
   * Submit an ownership change request.
   */
  public requestOwnershipChange(
    payload: AdminPlatformOwnershipChangeRequestPayload,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.requestOwnershipChange(
      payload,
      options,
    );
  }

  /**
   * Approve an ownership change request.
   */
  public approveChangeRequest(
    publicId: string,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipChangeRequestModel> {
    return this.changeRequests.approveChangeRequest(
      publicId,
      options,
    );
  }

  /**
   * Reject an ownership change request.
   */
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

  /**
   * Cancel an ownership change request.
   */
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

  // ---------------------------------------------------------------------------
  // Audit events
  // ---------------------------------------------------------------------------

  /**
   * Retrieve immutable ownership audit history.
   */
  public getAuditEvents(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipAuditEventModel[]> {
    return this.auditEvents.getAuditEvents(options);
  }
}

export const adminPlatformOwnershipApiFacade =
  new AdminPlatformOwnershipApiFacade();
