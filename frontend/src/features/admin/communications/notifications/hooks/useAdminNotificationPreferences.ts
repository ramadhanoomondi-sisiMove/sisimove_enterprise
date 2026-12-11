
'use client';

import { useQuery } from '@tanstack/react-query';

import { adminNotificationsApiFacade } from '../api';

// =============================================================================
// Query Keys
// =============================================================================

export const adminNotificationPreferenceKeys = {
  all: ['admin', 'notifications', 'preferences'] as const,

  // Directory
  lists: () =>
    [...adminNotificationPreferenceKeys.all, 'list'] as const,

  list: () =>
    [...adminNotificationPreferenceKeys.lists(), 'all'] as const,

  // Details
  details: () =>
    [...adminNotificationPreferenceKeys.all, 'detail'] as const,

  detail: (preferencePublicId: string) =>
    [
      ...adminNotificationPreferenceKeys.details(),
      preferencePublicId.trim(),
    ] as const,

  // Members
  members: () =>
    [...adminNotificationPreferenceKeys.all, 'member'] as const,

  byMember: (memberPublicId: string) =>
    [
      ...adminNotificationPreferenceKeys.members(),
      memberPublicId.trim(),
    ] as const,
};

// =============================================================================
// Notification Preference Directory
// =============================================================================

/**
 * Retrieves all notification preference aggregates.
 *
 * GET /notification-preferences
 */
export function useAdminNotificationPreferenceDirectory() {
  const query = useQuery({
    queryKey: adminNotificationPreferenceKeys.list(),

    queryFn: () =>
      adminNotificationsApiFacade.preferences.getAll(),
  });

  return {
    preferences: query.data ?? [],
    data: query.data,
    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

// =============================================================================
// Member Notification Preferences
// =============================================================================

/**
 * Retrieves notification preferences belonging to a member.
 *
 * GET /notification-preferences/by-member/:memberPublicId
 */
export function useAdminNotificationPreferences(
  memberPublicId: string | undefined,
) {
  const publicId = memberPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminNotificationPreferenceKeys.byMember(publicId)
      : [
          ...adminNotificationPreferenceKeys.members(),
          'missing-member-public-id',
        ],

    queryFn: () =>
      adminNotificationsApiFacade.preferences.getByMember(publicId),

    enabled: publicId.length > 0,
  });

  return {
    preference: query.data,
    data: query.data,
    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}

export default useAdminNotificationPreferences;
