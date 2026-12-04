// -----------------------------------------------------------------------------
// sisiMove Admin — Devices API
// -----------------------------------------------------------------------------
//
// Authenticated HTTP adapter for Device management.
//
// Responsibilities:
// - Execute authenticated Device API requests.
// - Keep endpoint paths out of feature hooks and UI components.
// - Map backend responses into AdminDevice models.
// - Preserve the backend request and response contract.
//
// Non-responsibilities:
// - Authentication session management.
// - Permission enforcement.
// - Device lifecycle policy.
// - Frontend filtering and pagination.
// - Direct persistence access.
//
// IMPORTANT:
// GET /devices and GET /devices/active are identity-scoped by the backend.
// They do not provide a global administrative device directory.
// -----------------------------------------------------------------------------

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  mapAdminDeviceResponse,
  mapAdminDeviceResponses,
} from '../mappers';

import type {
  AdminDevice,
  AdminDeviceApiResponse,
} from '../models/admin-device.model';

import type {
  AdminDeviceRecordSeenRequest,
  AdminDeviceRevokeRequest,
  AdminDeviceTrustRequest,
} from '../models/admin-device-operations.model';

import type { AdminDeviceType } from '../models/admin-device.enums';

import { ADMIN_DEVICES_ENDPOINTS } from './admin-devices.endpoints';

// =============================================================================
// Request Models
// =============================================================================

/**
 * Request body accepted by POST /devices.
 *
 * identityPublicId is deliberately excluded.
 * The backend obtains the identity from the authenticated principal.
 *
 * Fingerprint is required by the backend create DTO, but it is not returned
 * by DeviceResponse and must not be displayed by the frontend.
 */
export interface AdminDeviceCreateRequest {
  readonly fingerprint: string;

  readonly deviceType: AdminDeviceType;

  readonly name?: string;

  readonly platform?: string;

  readonly operatingSystem?: string;

  readonly operatingSystemVersion?: string;

  readonly browser?: string;

  readonly browserVersion?: string;

  readonly causationId?: string;
}

// =============================================================================
// API
// =============================================================================

export class AdminDevicesApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  /**
   * GET /devices
   *
   * Returns devices belonging to the authenticated identity.
   *
   * This is not a global administrative directory.
   */
  public async getDevices(): Promise<readonly AdminDevice[]> {
    const response =
      await authenticatedApiClient.get<AdminDeviceApiResponse[]>(
        ADMIN_DEVICES_ENDPOINTS.COLLECTION,
      );

    return mapAdminDeviceResponses(response);
  }

  /**
   * GET /devices/active
   *
   * Returns active devices belonging to the authenticated identity.
   */
  public async getActiveDevices(): Promise<readonly AdminDevice[]> {
    const response =
      await authenticatedApiClient.get<AdminDeviceApiResponse[]>(
        ADMIN_DEVICES_ENDPOINTS.ACTIVE,
      );

    return mapAdminDeviceResponses(response);
  }

  /**
   * GET /devices/:devicePublicId
   *
   * Retrieves one device by its public identifier.
   */
  public async getDevice(
    devicePublicId: string,
  ): Promise<AdminDevice> {
    const response =
      await authenticatedApiClient.get<AdminDeviceApiResponse>(
        ADMIN_DEVICES_ENDPOINTS.DETAIL(devicePublicId),
      );

    return mapAdminDeviceResponse(response);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  /**
   * POST /devices
   *
   * Creates a device for the authenticated identity.
   *
   * The identity identifier must never be supplied in the request body.
   */
  public async createDevice(
    request: AdminDeviceCreateRequest,
  ): Promise<AdminDevice> {
    const response =
      await authenticatedApiClient.post<AdminDeviceApiResponse>(
        ADMIN_DEVICES_ENDPOINTS.CREATE,
        request,
      );

    return mapAdminDeviceResponse(response);
  }

  /**
   * PATCH /devices/:devicePublicId/trust
   *
   * Requires device:trust.
   */
  public async trustDevice(
    devicePublicId: string,
    request: AdminDeviceTrustRequest,
  ): Promise<AdminDevice> {
    const response =
      await authenticatedApiClient.patch<AdminDeviceApiResponse>(
        ADMIN_DEVICES_ENDPOINTS.TRUST(devicePublicId),
        request,
      );

    return mapAdminDeviceResponse(response);
  }

  /**
   * PATCH /devices/:devicePublicId/seen
   *
   * Requires device:write.
   */
  public async recordDeviceSeen(
    devicePublicId: string,
    request: AdminDeviceRecordSeenRequest,
  ): Promise<AdminDevice> {
    const response =
      await authenticatedApiClient.patch<AdminDeviceApiResponse>(
        ADMIN_DEVICES_ENDPOINTS.RECORD_SEEN(devicePublicId),
        request,
      );

    return mapAdminDeviceResponse(response);
  }

  /**
   * PATCH /devices/:devicePublicId/revoke
   *
   * Requires device:revoke.
   */
  public async revokeDevice(
    devicePublicId: string,
    request: AdminDeviceRevokeRequest,
  ): Promise<AdminDevice> {
    const response =
      await authenticatedApiClient.patch<AdminDeviceApiResponse>(
        ADMIN_DEVICES_ENDPOINTS.REVOKE(devicePublicId),
        request,
      );

    return mapAdminDeviceResponse(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const adminDevicesApi = new AdminDevicesApi();