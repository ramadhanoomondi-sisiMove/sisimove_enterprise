
// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preferences API
// -----------------------------------------------------------------------------
//
// Handles Notification Preference aggregate HTTP operations.
//
// Responsibilities:
// - Execute authenticated preference requests.
// - Map backend responses into frontend models.
// - Preserve backend-owned preference summary values.
// - Keep HTTP transport separate from hooks and components.
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS,
} from './admin-notifications.endpoints';

import {
  AdminNotificationPreferenceMapper,
  type AdminNotificationPreferenceApiResponse,
} from '../mappers/admin-notification-preference.mapper';

import type {
  AdminNotificationPreference,
} from '../models/admin-notification-preference.model';

import type {
  AdminCreateNotificationPreferenceRequest,
  AdminUpdateNotificationPreferenceRequest,
} from '../models/admin-notification-preference-operations.model';

// =============================================================================
// API
// =============================================================================

export class AdminNotificationPreferencesApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  /**
   * GET /notification-preferences
   *
   * Retrieves all Notification Preference aggregates.
   *
   * Returns the complete preference directory.
   */
  public async getAll(): Promise<AdminNotificationPreference[]> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationPreferenceApiResponse[]
      >(
        ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS.list,
      );

    return response.map((preference) =>
      AdminNotificationPreferenceMapper.toModel(preference),
    );
  }

  /**
   * GET /notification-preferences/by-member/:memberPublicId
   *
   * Retrieves the preference aggregate belonging to a member.
   */
  public async getByMember(
    memberPublicId: string,
  ): Promise<AdminNotificationPreference> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationPreferenceApiResponse
      >(
        ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS.byMember(memberPublicId),
      );

    return AdminNotificationPreferenceMapper.toModel(response);
  }

  /**
   * GET /notification-preferences/:preferencePublicId
   *
   * Retrieves a preference aggregate by its public identity.
   */
  public async getByPublicId(
    preferencePublicId: string,
  ): Promise<AdminNotificationPreference> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationPreferenceApiResponse
      >(
        ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS.detail(preferencePublicId),
      );

    return AdminNotificationPreferenceMapper.toModel(response);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  /**
   * POST /notification-preferences
   *
   * Creates preferences for a member.
   *
   * The backend accepts only memberPublicId.
   * Initial preference values are owned by the backend entity defaults.
   */
  public async create(
    request: AdminCreateNotificationPreferenceRequest,
  ): Promise<AdminNotificationPreference> {
    const response =
      await authenticatedApiClient.post<
        AdminNotificationPreferenceApiResponse
      >(
        ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS.create,
        request,
      );

    return AdminNotificationPreferenceMapper.toModel(response);
  }

  /**
   * PATCH /notification-preferences/:preferencePublicId
   *
   * Updates the complete desired preference state.
   *
   * All nine category values are required by the backend request DTO.
   */
  public async update(
    preferencePublicId: string,
    request: AdminUpdateNotificationPreferenceRequest,
  ): Promise<AdminNotificationPreference> {
    const response =
      await authenticatedApiClient.patch<
        AdminNotificationPreferenceApiResponse
      >(
        ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS.update(preferencePublicId),
        request,
      );

    return AdminNotificationPreferenceMapper.toModel(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const adminNotificationPreferencesApi =
  new AdminNotificationPreferencesApi();

export default adminNotificationPreferencesApi;
